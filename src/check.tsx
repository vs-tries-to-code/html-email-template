// STEP 1: Imports.
import { formatDiagnostics, validate } from "@hyper-elements/react";
import { emailClients } from "@hyper-elements/email-clients";
import TrialEnding, { sampleData } from "./TrialEnding";

// STEP 2: Validate the email with the email-client checks switched on.
async function main() {
  const email = <TrialEnding {...sampleData} />;
  const report = validate(email, { plugins: [await emailClients()] });
  console.log("Valid:", report.valid);
  console.log(formatDiagnostics(report.diagnostics));
}

main();
