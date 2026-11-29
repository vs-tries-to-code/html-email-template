// STEP 1: Import the function that builds a theme.
import { defineTheme } from "@hyper-elements/react";

// STEP 2: Describe the brand ONCE here.
// Every element in the email reads its colors and fonts from this theme,
// so to re-brand the email you only change this file.
export const brand = defineTheme({
  colors: {
    background: "#f6f1e9", // warm cream page background
    foreground: "#1f2a37", // dark ink for body text
    primary: "#ff6b4a", // coral: buttons and links
    primaryForeground: "#ffffff", // white text on the coral button
    muted: "#6b7280", // grey for small print
    border: "#e7dfd1", // soft line color
  },
  fonts: {
    body: "Arial, Helvetica, sans-serif",
    heading: "Georgia, 'Times New Roman', serif",
  },
  fontSizes: { body: 16 },
  lineHeights: { body: 1.55 },
  elements: {
    // Every Button gets these defaults.
    Button: {
      borderRadius: 999,
      padding: [14, 32],
      fontWeight: 700,
      hover: { backgroundColor: "#e5502f" },
    },
    // Heading level 1 is big on desktop and smaller on phones.
    Heading: {
      by: { level: { 1: { fontSize: 34, lineHeight: 1.15, mobile: { fontSize: 28 } } } },
    },
  },
  // A named style we reuse for the white cards.
  styles: {
    card: {
      backgroundColor: "#ffffff",
      padding: 28,
      gap: 14,
      borderRadius: 16,
    },
  },
});
