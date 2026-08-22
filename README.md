# weather-tui

Terminal weather app (TUI) powered by [Open-Meteo](https://open-meteo.com) — no API key required. Built with Node.js + [Ink](https://github.com/vadimdemedes/ink).

![screenshot](img/Screenshot%202026-08-22%20152022.png)

## Features

- Big-digit temperature hero for current conditions
- 24-hour temperature sparkline + rain-chance strip
- 3-day forecast with min/max range bars
- Search any city by name (`/`)
- Auto-refresh every 10 minutes (toggle with `a`)
- Plain-text mode for scripts/pipes (`--once`)

## Install

Requires Node.js >= 18.

```sh
git clone https://github.com/pooh18528/-weather-tui.git
cd weather-tui
npm install
npm link   # optional: makes the `weather-tui` command global
```

## Usage

```sh
weather-tui              # interactive TUI (default: Bangkok)
weather-tui Tokyo        # start with another city
weather-tui Paris --once # print once and exit
```

## Keys

| Key | Action |
| --- | ------ |
| `r` | refresh |
| `a` | auto-refresh on/off |
| `/` | change city |
| `q` | quit |

## License

MIT
