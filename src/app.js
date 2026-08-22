import React, { useState, useEffect, useRef, useCallback } from "react";
import { Box, Text, useInput, useApp } from "ink";
import { geocode, fetchWeather } from "./api.js";
import { Header, Footer, LoadingView, ErrorView } from "./ui/chrome.js";
import { Current } from "./ui/current.js";
import { Hourly } from "./ui/hourly.js";
import { Forecast } from "./ui/daily.js";

const h = React.createElement;

const AUTO_MS = 10 * 60 * 1000;
const DRAFT_MAX = 40;

function View({ place, data, updated, auto, refreshing, error, searching, draft }) {
  return h(
    Box,
    { flexDirection: "column", paddingX: 1 },
    h(Header, { place, data, updated, auto, refreshing }),
    h(Current, { data }),
    h(Hourly, { data }),
    h(Forecast, { data, timezone: data.timezone }),
    h(Footer, { searching, draft, error })
  );
}

function WeatherApp({ query }) {
  const { exit } = useApp();
  const [state, setState] = useState({ status: "loading" });
  const [activeQuery, setActiveQuery] = useState(query);
  const [auto, setAuto] = useState(true);
  const [updated, setUpdated] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [searching, setSearching] = useState(false);
  const [draft, setDraft] = useState("");
  const placeRef = useRef(null);
  const busyRef = useRef(false);

  const load = useCallback(
    async (silent) => {
      if (busyRef.current) return;
      busyRef.current = true;
      if (!silent) setState({ status: "loading" });
      else setRefreshing(true);
      try {
        const place = placeRef.current ?? (await geocode(activeQuery));
        const data = await fetchWeather(place.latitude, place.longitude);
        placeRef.current = place;
        setState({ status: "done", place, data });
        setUpdated(new Date());
        setError(null);
      } catch (err) {
        setError(err.message);
        setState((s) => (s.status === "done" ? s : { status: "error", message: err.message }));
      } finally {
        busyRef.current = false;
        setRefreshing(false);
      }
    },
    [activeQuery]
  );

  useEffect(() => {
    load(false);
  }, [load]);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => load(true), AUTO_MS);
    return () => clearInterval(id);
  }, [auto, load]);

  useInput((input, key) => {
    if (searching) {
      if (key.return) {
        const q = draft.trim();
        setSearching(false);
        setDraft("");
        if (q) {
          placeRef.current = null;
          setActiveQuery(q);
        }
      } else if (key.escape) {
        setSearching(false);
        setDraft("");
      } else if (key.backspace || key.delete) {
        setDraft((d) => d.slice(0, -1));
      } else if (input && !key.ctrl && !key.meta && input >= " ") {
        setDraft((d) => (d + input).slice(0, DRAFT_MAX));
      }
      return;
    }

    if (input === "q" || input === "\u0003" || (key.ctrl && input === "c")) exit();
    else if (input === "r") load(true);
    else if (input === "a") setAuto((v) => !v);
    else if (input === "/") {
      setDraft("");
      setSearching(true);
    }
  });

  if (state.status === "loading") return h(LoadingView, { query: activeQuery });
  if (state.status === "error") return h(ErrorView, { message: state.message });

  return h(View, {
    place: state.place,
    data: state.data,
    updated,
    auto,
    refreshing,
    error,
    searching,
    draft,
  });
}

export { WeatherApp, View };
