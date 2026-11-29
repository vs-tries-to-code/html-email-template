# Trial Ending Email

A **trial-ending / renewal reminder** email template, built with [Hyper Elements](https://github.com/hyper-elements/hyper-elements) for the Hyper Elements Template Challenge.

![Trial ending email preview](docs/screenshot.png)

## The idea

Almost every subscription product sends this email, and it is hard to get right: it has to be clear, honest and a little persuasive, without feeling like a pressure tactic.

This template tells the story in three steps:

1. **Show the time left visually.** A 14-day **trial calendar** is drawn with a `Grid`. Used days are filled, the remaining days are outlines, and the last day has a highlighted border.
2. **Remind the person what they did.** Three stat boxes ("128 notes written") show their own progress during the trial.
3. **Be honest about what changes.** A Free vs Pro table shows exactly what happens on the end date, followed by one clear button and an easy way to switch to the Free plan.

It is fully **data-driven**. Change the props (name, days used, end date, price, stats) and the calendar, headline and copy update by themselves.

## How Hyper Elements is used

| Hyper Elements feature | Where | What it does here |
| --- | --- | --- |
| `<Email>` root with `previewText` | `src/TrialEnding.tsx` | Email-safe table HTML. The preview text changes with the days left. |
| `defineTheme()` | `src/theme.ts` | The brand (colors, fonts, button and heading styles, the reusable `card` style) is written once. |
| `token("colors.*")` | `src/TrialEnding.tsx` | Components read brand colors from the theme instead of hard-coding them. |
| `<Section tokens={...}>` | hero band | An inverted dark band, made by overriding theme tokens for one section only. |
| `<Grid columns={7} stackOnMobile={false}>` | `TrialCalendar` | The trial calendar. It keeps its two rows of 7 squares on phones. |
| `<Row>`, `<Column>`, `<Table>` | stats and plan table | Layout and data table. Rows stack on phones automatically. |
| `style={{ apply: ["card"] }}` | all cards | Uses the theme's named style. |
| `validate()` and `outline()` | `src/render.tsx` | Checks the template and prints its layout as text before rendering. |
| `@hyper-elements/email-clients` | `src/check.tsx` | Checks how classic Outlook, Gmail and Apple Mail will draw the email. |
| `render()` | `src/render.tsx` | Produces the final HTML and the plain-text version. |

The email-client check reports only **info** notes and no errors. For example, classic Outlook shows square corners instead of rounded ones, which is a graceful fallback.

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
out/                  rendered output
docs/screenshot.png   preview image
```

## License

MIT
