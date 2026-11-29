// STEP 1: Import the function that builds a theme.
import { defineTheme } from "@hyper-elements/react";

// STEP 2: The brand palette, written ONCE.
// The theme below reads from it, and the template imports it for the few
// places that need a specific swatch (the stat band, the icon circles).
export const palette = {
  ink: "#150d0d", // near-black: hero, headings, body text
  paper: "#ffffff", // page background
  indigo: "#2d11e9", // brand: countdown tiles, links
  yellow: "#f5bf0f", // the call-to-action color
  yellowHover: "#e0ab00",
  sage: "#9ac6c6", // teal-grey: stats band and small labels on dark
  cyan: "#10edf5", // accent: links on dark, one icon circle
  stone: "#dad5d0", // warm light grey: icon circle, soft text on dark
  taupe: "#5b5350", // secondary text on light, the footer band
} as const;

// STEP 3: Describe the brand to Hyper Elements.
// Every element reads its colors and fonts from this theme, so to re-brand
// the email you only change this file.
export const brand = defineTheme({
  colors: {
    background: palette.paper,
    foreground: palette.ink,
    primary: palette.indigo, // links
    primaryForeground: palette.ink, // dark text on the yellow button
    muted: palette.taupe,
    border: palette.stone,
  },
  fonts: {
    // The web fonts are loaded in src/render.tsx. Clients that block web
    // fonts fall back to Arial, so the layout still works.
    body: "'Inter', Arial, Helvetica, sans-serif",
    heading: "'Space Grotesk', Arial, Helvetica, sans-serif",
  },
  fontSizes: { body: 16 },
  lineHeights: { body: 1.55 },
  elements: {
    // Every Button becomes the big yellow pill.
    Button: {
      backgroundColor: palette.yellow,
      color: palette.ink,
      borderRadius: 999,
      padding: [16, 36],
      fontWeight: 700,
      hover: { backgroundColor: palette.yellowHover },
    },
    // Heading level 1 is big on desktop and smaller on phones.
    Heading: {
      by: { level: { 1: { fontSize: 42, lineHeight: 1.1, mobile: { fontSize: 30 } } } },
    },
  },
  // Named styles we reuse.
  styles: {
    // One countdown tile: indigo block, big white number.
    countdownTile: {
      backgroundColor: palette.indigo,
      borderRadius: 14,
      padding: [18, 0],
    },
    // The number inside a countdown tile. Smaller on phones so four tiles fit.
    countdownNumber: {
      fontSize: 52,
      lineHeight: 1,
      textAlign: "center",
      color: "#ffffff",
      mobile: { fontSize: 34 },
    },
  },
});
