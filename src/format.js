export const TEMP_MIN = -15;
export const TEMP_MAX = 45;
export const GAUGE_LEN = 30;

const CODES = {
  0: ["Clear sky", "☀️"],
  1: ["Mainly clear", "🌤️"],
  2: ["Partly cloudy", "⛅"],
  3: ["Overcast", "☁️"],
  45: ["Fog", "🌫️"],
  48: ["Depositing rime fog", "🌫️"],
  51: ["Light drizzle", "🌦️"],
  53: ["Drizzle", "🌦️"],
  55: ["Dense drizzle", "🌧️"],
  56: ["Light freezing drizzle", "🌧️"],
  57: ["Dense freezing drizzle", "🌧️"],
  61: ["Slight rain", "🌦️"],
  63: ["Rain", "🌧️"],
  65: ["Heavy rain", "🌧️"],
  66: ["Light freezing rain", "🌧️"],
  67: ["Heavy freezing rain", "🌧️"],
  71: ["Slight snowfall", "🌨️"],
  73: ["Snowfall", "🌨️"],
  75: ["Heavy snowfall", "❄️"],
  77: ["Snow grains", "❄️"],
  80: ["Light showers", "🌦️"],
  81: ["Showers", "🌧️"],
  82: ["Violent showers", "⛈️"],
  85: ["Snow showers", "🌨️"],
  86: ["Heavy snow showers", "❄️"],
  95: ["Thunderstorm", "⛈️"],
  96: ["Thunderstorm with hail", "⛈️"],
  99: ["Thunderstorm with heavy hail", "⛈️"],
};

export function describeWeather(code) {
  return CODES[code] ?? ["Unknown", "❓"];
}

const SHORTEN = [
  ["Thunderstorm with heavy hail", "Storm + hail"],
  ["Thunderstorm with hail", "Storm + hail"],
  ["Thunderstorm", "Storm"],
  ["Depositing rime fog", "Rime fog"],
  ["Freezing ", ""],
];

export function shortLabel(label) {
  let s = label;
  for (const [from, to] of SHORTEN) s = s.replaceAll(from, to);
  return s;
}

export function formatPressure(hPa) {
  return `${Math.round(hPa)} hPa`;
}

export function windDirection(deg) {
  const dirs = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  const idx = Math.round((deg % 360) / 22.5) % 16;
  return `${dirs[idx]} (${Math.round(deg)}°)`;
}

export function uvCategory(uv) {
  if (uv < 3) return "Low";
  if (uv < 6) return "Moderate";
  if (uv < 8) return "High";
  if (uv < 11) return "Very High";
  return "Extreme";
}

export function uvColor(uv) {
  if (uv < 3) return "green";
  if (uv < 6) return "yellow";
  if (uv < 8) return "red";
  return "magenta";
}

export function formatVisibility(meters) {
  if (!Number.isFinite(meters)) return "—";
  const km = meters / 1000;
  return km >= 10 ? `${Math.round(km)} km` : `${km.toFixed(1)} km`;
}

export function tempColor(t) {
  if (t <= 10) return "cyan";
  if (t <= 20) return "blue";
  if (t <= 26) return "green";
  if (t <= 30) return "yellow";
  if (t <= 34) return "magenta";
  return "red";
}

function clamp01(x) {
  return Math.max(0, Math.min(1, x));
}

export function gaugeSpans(t, len = GAUGE_LEN) {
  const filled = Math.round(clamp01((t - TEMP_MIN) / (TEMP_MAX - TEMP_MIN)) * len);
  const spans = [];
  for (let i = 0; i < len; i++) {
    if (i < filled) {
      const cellTemp = TEMP_MIN + ((i + 0.5) / len) * (TEMP_MAX - TEMP_MIN);
      spans.push({ ch: "▄", color: tempColor(cellTemp) });
    } else {
      spans.push({ ch: "▁", color: "gray", dim: true });
    }
  }
  return spans;
}

export function rangeSpans(lo, hi, min, max, len = 18) {
  const span = Math.max(1, hi - lo);
  const a = Math.round(((min - lo) / span) * (len - 1));
  const b = Math.round(((max - lo) / span) * (len - 1));
  const spans = [];
  for (let i = 0; i < len; i++) {
    if (i >= a && i <= b) {
      spans.push({ ch: "█", color: tempColor(lo + (i / (len - 1)) * span) });
    } else {
      spans.push({ ch: "░", color: "gray", dim: true });
    }
  }
  return spans;
}

export function rainBar(p) {
  const n = Math.round((clamp01(p / 100)) * 10);
  return "█".repeat(n) + "░".repeat(10 - n);
}
