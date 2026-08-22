import React from "react";
import { render } from "ink";
import { PassThrough } from "node:stream";
import { WeatherApp } from "./src/app.js";

const stdout = new PassThrough();
let out = "";
stdout.on("data", (d) => (out += d.toString()));
const stdin = new PassThrough();
stdin.isTTY = true;
stdin.setRawMode = () => {};
stdin.resume = () => stdin;
stdin.ref = () => {};
stdin.unref = () => {};

const { unmount } = render(React.createElement(WeatherApp, { query: "Bangkok" }), {
  stdout,
  stdin,
  exitOnCtrlC: false,
});

setTimeout(() => {
  const hasLocation = out.includes("Bangkok");
  const hasNow = out.includes("Now");
  const hasHourly = out.includes("Hours");
  const hasForecast = out.includes("Forecast");
  const pass = hasLocation && hasNow && hasHourly && hasForecast;
  console.log(`location=${hasLocation} now=${hasNow} hourly=${hasHourly} forecast=${hasForecast}`);
  unmount();
  process.exit(pass ? 0 : 2);
}, 6000);