# Trial Ending Email

A **trial-ending / renewal reminder** email template, built with [Hyper Elements](https://github.com/hyper-elements/hyper-elements) for the Hyper Elements Template Challenge.

![Trial ending email preview](docs/screencast.mp4)

## The idea

Almost every subscription product sends this email, and it is hard to get right: it has to be clear, honest and a little persuasive, without feeling like a pressure tactic.

This template tells the story in four beats:

1. **Make the time left impossible to miss.** A dark hero band shows a **live-style countdown** (days, hours, minutes, seconds) in bold indigo tiles, with one plain headline under it.
2. **Make the next step obvious.** A single yellow button ("Keep Nimbus Pro") sits right under the intro, with the price and "Cancel anytime" beneath it.
3. **Remind the person what they did.** A teal band shows three stats from their own trial ("128 notes written").
4. **Be honest about what changes.** A 2 x 2 grid explains what Pro adds, a second button repeats the call to action, and the footer offers an easy way to switch to the Free plan.

The dark hero and the dark footer bookend the email, and the palette stays small: ink, indigo, yellow, teal-grey and one cyan accent.

It is fully **data-driven**. Change the props (name, time left, end date, price, stats, benefits) and the countdown, headline, preview text and copy update by themselves.

## How Hyper Elements is used

| Hyper Elements feature | Where | What it does here |
| --- | --- | --- |
| `<Email>` root with `previewText` | `src/TrialEnding.tsx` | Email-safe table HTML. The preview text changes with the time left. |
| `defineTheme()` | `src/theme.ts` | The brand (colors, fonts, the yellow pill `Button`, heading sizes, reusable countdown styles) is written once. |
| `<Section tokens={...}>` | hero, stats band, footer | Full-width colored bands, made by overriding theme tokens for one section only. |
| `<Row stackOnMobile={false}>` with sized `Column`s | countdown | Four tiles and three yellow colons in one row. They stay in one row on phones. |
| `<Grid columns={3} stackOnMobile={false}>` | stats band | Three stats side by side, also on phones. |
| `<Grid columns={2}>` | "Why keep Pro?" | The 2 x 2 benefit grid. It stacks to one column on phones. |
| `style={{ apply: ["countdownTile"] }}` | countdown | Uses a named style from the theme. |
| `mobile: { fontSize }` | theme | The big numbers and the headline shrink on small screens. |
| `<Button>`, `<Link>`, `<Span>`, `<Heading>`, `<Text>`, `<Column>` | everywhere | Content and layout primitives. |
| `validate()` and `outline()` | `src/render.tsx` | Checks the template and prints its layout as text before rendering. |
| `@hyper-elements/email-clients` | `src/check.tsx` | Checks how classic Outlook, Gmail and Apple Mail will draw the email. |
| `render()` | `src/render.tsx` | Produces the final HTML and the plain-text version. |

## Notes on email clients

- **Fonts.** The design uses Inter and Space Grotesk. `src/render.tsx` adds a Google Fonts `<link>` to the rendered HTML. Apple Mail and iOS Mail show the web fonts; Gmail and classic Outlook ignore them and fall back to Arial, so the layout holds either way.
- **Icons.** Email clients such as Gmail strip inline SVG, so the four benefit icons are plain text symbols inside colored circles.
- **Outlook.** `npm run check` reports only info notes, no errors. Classic Outlook shows square corners instead of rounded ones and ignores letter spacing, which are graceful fallbacks.
- **Countdown.** The numbers are plain text, passed in as props. A real app computes them when it sends the email (or uses a countdown-image service for a ticking effect).

## Run it

You need Node.js 18 or newer.

```bash
npm install
npm run render   # validates the template and writes out/trial-ending.html and out/trial-ending.txt
npm run check    # checks the email against Outlook, Gmail, Apple Mail and other clients
```

Open `out/trial-ending.html` in your browser to see the email.

## Make it yours

- **Change the brand:** edit `src/theme.ts`.
- **Change the content:** edit the `sampleData` object in `src/TrialEnding.tsx`, or pass your own props.
- **Use it in your app:** import the component and render it on your server.

```tsx
import { render } from "@hyper-elements/react";
import TrialEnding from "./src/TrialEnding";

const { html, text } = await render(<TrialEnding {...yourData} />);
```

## Files

```
src/theme.ts          the brand
src/TrialEnding.tsx   the email template
src/render.tsx        validates and renders to HTML and text
src/check.tsx         email client checks
out/                  rendered output (created by npm run render)
docs/screenshot.png   preview image
LICENSE               MIT license
```

## License

MIT. See [LICENSE](LICENSE).
