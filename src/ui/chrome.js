import React from "react";
import { Box, Text, useStdout } from "ink";
import { Spinner } from "./bits.js";

const h = React.createElement;

export function Header({ place, data, updated, auto, refreshing }) {
  const { stdout } = useStdout();
  const width = Math.max(40, stdout?.columns ?? 80);

  const coords = `${place.latitude.toFixed(2)}°, ${place.longitude.toFixed(2)}°`;
  const local = data.current.time ? `${data.current.time.slice(11, 16)} local` : "";
  const updatedStr = updated ? `updated ${updated.toLocaleTimeString("en-GB")}` : "";

  const title = ` ${place.name}${place.country ? `, ${place.country.toUpperCase()}` : ""} `;
  const right = `${local}${local && updatedStr ? " · " : ""}${updatedStr} `;
  const pad = Math.max(1, width - title.length - right.length);
  const banner = title + " ".repeat(pad) + right;

  const status = [h(Text, { key: "c", dimColor: true }, coords)];
  if (refreshing) status.push(h(Spinner, { key: "s", label: "refreshing…" }));
  status.push(h(Text, { key: "a", dimColor: true }, `Auto-refresh ${auto ? "on" : "off"}`));

  return h(
    Box,
    { flexDirection: "column", marginTop: 1, marginBottom: 1 },
    h(Text, { backgroundColor: "green", color: "black", bold: true }, banner),
    h(Box, { gap: 2, marginTop: 1 }, status)
  );
}

export function Footer({ searching, draft, error }) {
  if (searching) {
    return h(
      Box,
      { marginTop: 1 },
      h(Text, { color: "cyan", bold: true }, " City: "),
      h(Text, null, draft),
      h(Text, { color: "cyan" }, "▌"),
      h(Text, { dimColor: true }, "  Enter search · Esc cancel")
    );
  }
  return h(
    Box,
    { marginTop: 1, flexDirection: "column" },
    error ? h(Text, { color: "yellow" }, `⚠ ${error} — showing last data · r to retry`) : null,
    h(
      Text,
      { dimColor: true },
      h(Text, { bold: true }, "r"),
      " refresh · ",
      h(Text, { bold: true }, "a"),
      " auto · ",
      h(Text, { bold: true }, "/"),
      " city · ",
      h(Text, { bold: true }, "q"),
      " quit"
    )
  );
}

export function LoadingView({ query }) {
  return h(Box, { paddingX: 1, paddingY: 1 }, h(Spinner, { label: `Fetching weather for “${query}”…` }));
}

export function ErrorView({ message }) {
  return h(
    Box,
    { flexDirection: "column", paddingX: 1, paddingY: 1 },
    h(Text, { color: "red" }, `✖ ${message}`),
    h(Text, { dimColor: true }, 'Try: weather-tui Bangkok — or press / inside the app to search a city')
  );
}
