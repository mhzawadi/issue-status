import { defineConfig } from "issue-status";
import { github } from "issue-status/providers";

export default defineConfig({
  name: "Horwood System Status",
  description: "Status page for my services",
  favicon: "./assets/favicon.png",
  provider: github({
    owner: "mhzawadi",
    repo: "issue-status",
  }),
  // Colours from horwood.biz
  theme: {
    light: {
      background: "#f9f9f9",
      foreground: "#000000",
      card: "#ffffff",
      muted: "#e2e2e2",
      mutedForeground: "#555555",
      operational: "#367627",
      degraded: "#a16207",
      partialOutage: "#c2410c",
      majorOutage: "#c91a09",
      unknown: "#555555",
      maintenance: "#0055bf",
    },
    dark: {
      background: "#2c3e50",
      foreground: "#f0f0f0",
      card: "#222e3a",
      muted: "#34495e",
      mutedForeground: "#cccccc",
      operational: "#73bc45",
      degraded: "#f8e146",
      partialOutage: "#fb923c",
      majorOutage: "#f87171",
      unknown: "#cccccc",
      maintenance: "#64b5f6",
    },
  },
  // Fonts, header, links and brick-style cards
  css: "./horwood.css",
});
