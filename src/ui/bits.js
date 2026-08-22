import React, { useState, useEffect } from "react";
import { Box, Text, useStdout } from "ink";

const h = React.createElement;

const SPINNER_FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

const DIGITS = {
  "0": ["███ ", "█  █", "█  █", "█  █", "███ "],
  "1": [" █  ", "██  ", " █  ", " █  ", "███ "],
  "2": ["███ ", "   █", "███ ", "█   ", "███ "],
  "3": ["███ ", "   █", "███ ", "   █", "███ "],
  "4": ["█  █", "█  █", "███ ", "   █", "   █"],
  "5": ["███ ", "█   ", "███ ", "   █", "███ "],
  "6": ["███ ", "█   ", "███ ", "█  █", "███ "],
  "7": ["███ ", "   █", "  █ ", " █  ", " █  "],
  "8": ["███ ", "█  █", "███ ", "█  █", "███ "],
  "9": ["███ ", "█  █", "███ ", "   █", "███ "],
  "-": ["    ", "    ", "███ ", "    ", "    "],
};

export function BigTemp({ value, color }) {
  const s = String(Math.round(value));
  const rows = [0, 1, 2, 3, 4].map((r) =>
    s
      .split("")
      .map((ch) => (DIGITS[ch] ?? DIGITS["0"])[r])
      .join(" ")
  );
  return h(
    Box,
    { flexDirection: "column" },
    rows.map((row, i) => h(Text, { key: i, bold: true, color }, row))
  );
}

export function Sparkline({ values, colors }) {
  const BLOCKS = "▁▂▃▄▅▆▇█";
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(0.001, max - min);
  return h(
    Text,
    null,
    values.map((v, i) => {
      const idx = Math.round(((v - min) / span) * (BLOCKS.length - 1));
      return h(Text, { key: i, color: colors[i] }, BLOCKS[idx]);
    })
  );
}

export function RainStrip({ values }) {
  return h(
    Text,
    null,
    values.map((p, i) => {
      const ch = p < 10 ? "·" : p < 25 ? "░" : p < 50 ? "▒" : p < 75 ? "▓" : "█";
      const color = p < 25 ? "gray" : p < 50 ? "cyan" : "blue";
      return h(Text, { key: i, color }, ch);
    })
  );
}

export function Spinner({ label = "" }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => v + 1), 80);
    return () => clearInterval(id);
  }, []);
  return h(Text, { color: "cyan" }, `${SPINNER_FRAMES[i % SPINNER_FRAMES.length]}${label ? ` ${label}` : ""}`);
}

export function Panel({ title, color, marginTop = 1, children }) {
  return h(
    Box,
    { flexDirection: "column", borderStyle: "round", borderColor: color, paddingX: 2, paddingY: 1, marginTop },
    h(Text, { bold: true, color }, title),
    children
  );
}

export function Divider({ marginTop = 1 }) {
  const { stdout } = useStdout();
  const width = Math.max(20, (stdout?.columns ?? 80) - 6);
  return h(Box, { marginTop }, h(Text, { dimColor: true }, "─".repeat(width)));
}

export function Metric({ icon, label, value, color }) {
  return h(
    Box,
    { gap: 1 },
    h(Box, { width: 3 }, h(Text, null, icon)),
    h(Box, { width: 10 }, h(Text, { dimColor: true }, label)),
    h(Text, { bold: true, color: color || "white" }, value)
  );
}

export function Spans({ spans }) {
  return h(Text, null, spans.map((s, i) => h(Text, { key: i, color: s.color, dimColor: Boolean(s.dim) }, s.ch)));
}
