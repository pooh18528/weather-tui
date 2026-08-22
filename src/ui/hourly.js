import React from "react";
import { Box, Text } from "ink";
import { tempColor, describeWeather } from "../format.js";
import { Panel, Sparkline, RainStrip } from "./bits.js";

const h = React.createElement;

const HOURS = 24;

export function Hourly({ data }) {
  const { hourly, current } = data;
  const idx = hourly.time.findIndex((t) => t >= current.time);
  const start = idx < 0 ? 0 : idx;
  const n = Math.min(HOURS, hourly.time.length - start);

  const times = Array.from({ length: n }, (_, i) => hourly.time[start + i]);
  const temps = times.map((_, i) => hourly.temperature_2m[start + i]);
  const rain = times.map((_, i) => hourly.precipitation_probability[start + i]);
  const colors = temps.map(tempColor);
  const codes = times.map((_, i) => describeWeather(hourly.weather_code[start + i]));

  const labelPositions = [0, 6, 12, 18].filter((p) => p < n);
  let axis = "";
  let pos = 0;
  for (const p of labelPositions) {
    const lab = `${times[p].slice(11, 13)}h`;
    axis += " ".repeat(Math.max(0, p - pos)) + lab;
    pos = p + lab.length;
  }

  const hit = rain.findIndex((r) => r >= 50);
  const hint =
    hit >= 0
      ? h(
          Text,
          { color: "cyan" },
          `☔ ${codes[hit][1]} ${codes[hit][0]} likely around ${times[hit].slice(11, 16)}`
        )
      : h(Text, { dimColor: true }, "No significant rain expected in the next 24h");

  return h(
    Panel,
    { title: "🕐 Next 24 Hours", color: "magenta" },
    h(Box, { marginTop: 1 }, h(Sparkline, { values: temps, colors })),
    h(Text, { dimColor: true }, axis),
    h(Box, { marginTop: 1 }, h(RainStrip, { values: rain }), h(Text, { dimColor: true }, "  rain chance")),
    h(Box, { marginTop: 1 }, hint)
  );
}
