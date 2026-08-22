const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

const TIMEOUT_MS = 10_000;
const RETRIES = 2;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function describeError(err) {
  if (err?.name === "TimeoutError" || err?.name === "AbortError") return "timed out";
  const cause = err?.cause?.code ?? err?.cause?.message;
  return cause ? `${err.message} [${cause}]` : err.message;
}

async function getJson(url, label) {
  let lastErr;
  for (let attempt = 0; ; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
      if (!res.ok) throw new Error(`${label} failed (HTTP ${res.status})`);
      return await res.json();
    } catch (err) {
      lastErr = new Error(`${label}: ${describeError(err)}`);
      const match = err.message.match(/HTTP (\d{3})/);
      const status = match ? Number(match[1]) : null;
      const retryable = status === null || status === 429 || status >= 500;
      if (!retryable || attempt >= RETRIES) throw lastErr;
      await sleep(700 * 2 ** attempt);
    }
  }
}

export async function geocode(query) {
  const url = `${GEO_URL}?name=${encodeURIComponent(query)}&count=1&language=en&format=json`;
  const data = await getJson(url, "Geocoding");
  const hit = data.results?.[0];
  if (!hit) throw new Error(`Location not found: "${query}"`);
  return {
    name: hit.name,
    country: hit.country,
    admin1: hit.admin1,
    latitude: hit.latitude,
    longitude: hit.longitude,
  };
}

export async function fetchWeather(latitude, longitude) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,pressure_msl,wind_speed_10m,wind_direction_10m,uv_index,visibility",
    hourly:
      "temperature_2m,apparent_temperature,weather_code,precipitation_probability,wind_speed_10m",
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max",
    timezone: "auto",
    forecast_days: 3,
  });
  return getJson(`${FORECAST_URL}?${params}`, "Weather request");
}
