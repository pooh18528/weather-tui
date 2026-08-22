import { describeWeather, formatPressure, windDirection, uvCategory, formatVisibility } from "./format.js";

export function plainText(place, data) {
  const [label, icon] = describeWeather(data.current.weather_code);
  const tz = data.timezone;
  const day = (date) =>
    new Date(`${date}T12:00:00`).toLocaleString("en-GB", { timeZone: tz, weekday: "short" });
  const lines = [];
  lines.push(
    `Location: ${place.name}${place.admin1 ? `, ${place.admin1}` : ""}${place.country ? ` (${place.country})` : ""} · ${place.latitude.toFixed(2)}°, ${place.longitude.toFixed(2)}°`
  );
  lines.push(
    `Now: ${Math.round(data.current.temperature_2m)}°C (feels like ${Math.round(data.current.apparent_temperature)}°C) — ${icon} ${label}`
  );
  lines.push(
    `Humidity: ${data.current.relative_humidity_2m}% · Wind: ${Math.round(data.current.wind_speed_10m)} km/h ${windDirection(data.current.wind_direction_10m)} · Pressure: ${formatPressure(data.current.pressure_msl)} · Visibility: ${formatVisibility(data.current.visibility)} · UV ${data.current.uv_index} ${uvCategory(data.current.uv_index)}`
  );
  data.daily.time.forEach((date, i) => {
    const [flabel, ficon] = describeWeather(data.daily.weather_code[i]);
    lines.push(
      `${day(date)}: ${ficon} ${flabel} · ▲${Math.round(data.daily.temperature_2m_max[i])}° ▼${Math.round(data.daily.temperature_2m_min[i])}° · Rain ${data.daily.precipitation_probability_max[i]}%`
    );
  });
  return lines.join("\n");
}
