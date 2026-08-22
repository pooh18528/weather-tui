#!/usr/bin/env node
import React from "react";
import { render } from "ink";
import { fileURLToPath } from "node:url";
import { realpathSync } from "node:fs";
import { geocode, fetchWeather } from "./api.js";
import { plainText } from "./plain.js";
import { WeatherApp } from "./app.js";

const h = React.createElement;

const HELP = `weather-tui — terminal weather (Open-Meteo)

Usage:
  weather-tui [city]        interactive TUI (default: Bangkok)
  weather-tui [city] --once print once and exit
  weather-tui --help        show this help

Keys:
  r  refresh      a  auto-refresh on/off
  /  change city  q  quit`;

function parseArgs(argv) {
  const args = argv.slice(2);
  if (args.includes("-h") || args.includes("--help")) return { mode: "help" };
  const once = args.includes("--once");
  const query = args.filter((a) => a !== "--once").join(" ") || "Bangkok";
  return { mode: once ? "once" : "tui", query };
}

async function runOnce(query) {
  const place = await geocode(query);
  const data = await fetchWeather(place.latitude, place.longitude);
  process.stdout.write(plainText(place, data) + "\n");
}

async function main() {
  const { mode, query } = parseArgs(process.argv);
  if (mode === "help") {
    process.stdout.write(HELP + "\n");
    return;
  }
  try {
    if (mode === "once" || !process.stdin.isTTY) await runOnce(query);
    else render(h(WeatherApp, { query }));
  } catch (err) {
    process.stderr.write(`Error: ${err && err.message ? err.message : err}\n`);
    process.exit(1);
  }
}

const isMain =
  process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) await main();
