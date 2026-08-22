import React from "react";
import { Box, Text } from "ink";
import {
  describeWeather,
  formatPressure,
  windDirection,
  uvCategory,
  uvColor,
  formatVisibility,
  tempColor,
} from "../format.js";
import { Panel, Metric, BigTemp, Divider } from "./bits.js";

const h = React.createElement;

function MetricRow({ left, right }) {
  return h(Box, null, h(Box, { width: 34 }, left), right);
}

export function Current({ data }) {
  const c = data.current;
  const [label, icon] = describeWeather(c.weather_code);
  const tcol = tempColor(c.temperature_2m);

  return h(
    Panel,
    { title: `${icon} Now`, color: "cyan", marginTop: 0 },
    h(
      Box,
      { gap: 3 },
      h(
        Box,
        { gap: 1 },
        h(BigTemp, { value: c.temperature_2m, color: tcol }),
        h(
          Box,
          { flexDirection: "column", justifyContent: "flex-end", paddingBottom: 0 },
          h(Text, { bold: true, color: tcol }, "°C")
        )
      ),
      h(
        Box,
        { flexDirection: "column", justifyContent: "center" },
        h(Text, { bold: true }, label),
        h(Text, { dimColor: true }, `Feels like ${Math.round(c.apparent_temperature)}°C`),
        h(
          Text,
          null,
          Number(c.is_day) === 1 ? h(Text, { color: "yellow" }, "☀ Daytime") : h(Text, { color: "blue" }, "☾ Night")
        ),
        h(
          Text,
          { dimColor: true },
          `▲ ${Math.round(data.daily.temperature_2m_max[0])}°   ▼ ${Math.round(data.daily.temperature_2m_min[0])}°`
        )
      )
    ),
    h(Divider, { marginTop: 1 }),
    h(
      Box,
      { marginTop: 1, flexDirection: "column" },
      h(MetricRow, {
        key: "r1",
        left: h(Metric, { icon: "💧", label: "Humidity", value: `${c.relative_humidity_2m}%` }),
        right: h(Metric, { icon: "🌬️", label: "Wind", value: `${Math.round(c.wind_speed_10m)} km/h ${windDirection(c.wind_direction_10m)}` }),
      }),
      h(MetricRow, {
        key: "r2",
        left: h(Metric, { icon: "🗜️", label: "Pressure", value: formatPressure(c.pressure_msl) }),
        right: h(Metric, { icon: "🌫️", label: "Visibility", value: formatVisibility(c.visibility) }),
      }),
      h(MetricRow, {
        key: "r3",
        left: h(Metric, { icon: "☀️", label: "UV index", value: `${c.uv_index} ${uvCategory(c.uv_index)}`, color: uvColor(c.uv_index) }),
        right: h(Metric, { icon: "🌧️", label: "Precip", value: `${c.precipitation} mm` }),
      })
    )
  );
}
