import React from "react";
import { Box, Text } from "ink";
import { describeWeather, shortLabel, rangeSpans } from "../format.js";
import { Panel, Spans } from "./bits.js";

const h = React.createElement;

const BAR_LEN = 16;

export function Forecast({ data, timezone }) {
  const d = data.daily;
  const lo = Math.min(...d.temperature_2m_min);
  const hi = Math.max(...d.temperature_2m_max);

  const rows = d.time.map((date, i) => {
    const [label, icon] = describeWeather(d.weather_code[i]);
    return {
      day: new Date(`${date}T12:00:00`).toLocaleString("en-GB", { timeZone: timezone, weekday: "short" }),
      icon,
      label: shortLabel(label),
      max: d.temperature_2m_max[i],
      min: d.temperature_2m_min[i],
      rain: d.precipitation_probability_max[i],
      sunrise: d.sunrise[i].slice(11, 16),
      sunset: d.sunset[i].slice(11, 16),
      isToday: i === 0,
    };
  });

  return h(
    Panel,
    { title: "📅 3-Day Forecast", color: "green" },
    h(
      Box,
      { flexDirection: "column", marginTop: 1, gap: 1 },
      rows.map((r, i) =>
        h(
          Box,
          { key: i, gap: 1 },
          h(Box, { width: 5 }, h(Text, { bold: true, color: r.isToday ? "green" : "white" }, r.isToday ? "today" : r.day)),
          h(Box, { width: 3 }, h(Text, null, r.icon)),
          h(Box, { width: 14 }, h(Text, { dimColor: true }, r.label)),
          h(Spans, { spans: rangeSpans(lo, hi, r.min, r.max, BAR_LEN) }),
          h(
            Box,
            { width: 9 },
            h(Text, { color: "red", bold: r.isToday }, `${Math.round(r.max)}°`),
            h(Text, { color: "blue" }, ` ${Math.round(r.min)}°`)
          ),
          h(Box, { width: 4 }, h(Text, { color: r.rain >= 40 ? "cyan" : "gray" }, `${r.rain}%`)),
          h(Text, { dimColor: true }, `↑${r.sunrise} ↓${r.sunset}`)
        )
      )
    )
  );
}
