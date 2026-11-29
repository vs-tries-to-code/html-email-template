// STEP 1: Imports.
import { mkdir, writeFile } from "node:fs/promises";
import { ElementsError, formatDiagnostics, outline, render, validate } from "@hyper-elements/react";
import TrialEnding, { sampleData } from "./TrialEnding";

// STEP 2: A function that builds the email and saves the files.
async function main() {
  // Build the email element from the sample data.
  const email = <TrialEnding {...sampleData} />;

  // Check the template for mistakes BEFORE rendering.
  const report = validate(email);
  console.log("Valid:", report.valid);
  console.log(formatDiagnostics(report.diagnostics));
  if (!report.valid) {
    process.exitCode = 1;
    return;
  }

  // Print the layout as text so we can read the structure.
  console.log(outline(email));

  // Turn the email into HTML and plain text.
  const rendered = await render(email);
  const { text, diagnostics } = rendered;
  console.log(formatDiagnostics(diagnostics));

  // Load the two brand web fonts (Inter and Space Grotesk) from Google Fonts.
  // Apple Mail, iOS Mail and some others show them. Gmail and classic Outlook
  // ignore web fonts and fall back to Arial, which the theme already lists.
  const fontLink =
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&amp;family=Space+Grotesk:wght@700&amp;display=swap">';
  const html = rendered.html.replace("</head>", `${fontLink}</head>`);

  // Save both files in the out folder.
  await mkdir("out", { recursive: true });
  await writeFile("out/trial-ending.html", html);
  await writeFile("out/trial-ending.txt", text);
  console.log("Saved out/trial-ending.html and out/trial-ending.txt");
}

// STEP 3: Run it, and show a clear message if Hyper Elements throws.
main().catch(function handleError(error) {
  if (error instanceof ElementsError) {
    console.error(formatDiagnostics(error.diagnostics));
    process.exitCode = 1;
    return;
  }
  throw error;
});
