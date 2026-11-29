// STEP 1: Import the building blocks from Hyper Elements.
import {
  Button, Column, Divider, Email, Grid, Heading, Link,
  Row, Section, Span, Table, TableCell, TableRow, Text, token,
} from "@hyper-elements/react";
import { brand } from "./theme";

// STEP 2: Describe the data the email needs.
// A real app would fill these in from its database.
export interface TrialEndingProps {
  firstName: string;
  planName: string;
  trialLength: number; // total days in the trial, e.g. 14
  daysUsed: number; // days already used, e.g. 11
  endDate: string; // e.g. "Dec 2"
  price: string; // e.g. "$9 / month"
  upgradeUrl: string;
  cancelUrl: string;
  stats: { value: string; label: string }[]; // what the person did during the trial
}

// STEP 3: Sample data so the template renders by itself.
export const sampleData: TrialEndingProps = {
  firstName: "Ada",
  planName: "Nimbus Pro",
  trialLength: 14,
  daysUsed: 11,
  endDate: "Dec 2",
  price: "$9 / month",
  upgradeUrl: "https://example.com/upgrade",
  cancelUrl: "https://example.com/cancel",
  stats: [
    { value: "128", label: "notes written" },
    { value: "9", label: "notebooks made" },
    { value: "3", label: "teammates invited" },
  ],
};

// STEP 4: One little square of the trial calendar.
// A used day is filled coral. A day that is still left is an outline.
function DayCell(props: { dayNumber: number; isUsed: boolean; isLast: boolean }) {
  const filled = props.isUsed;
  return (
    <Column
      style={{
        padding: [8, 0],
        borderRadius: 8,
        backgroundColor: filled ? "#ff6b4a" : "#2b3748",
        border: props.isLast
          ? { width: 2, style: "solid", color: "#ffd9cf" }
          : { width: 2, style: "solid", color: filled ? "#ff6b4a" : "#3d4b60" },
      }}
    >
      <Text
        style={{
          textAlign: "center",
          fontWeight: 700,
          fontSize: 14,
          color: filled ? "#ffffff" : "#9fb0c8",
        }}
      >
        {props.dayNumber}
      </Text>
    </Column>
  );
}

// STEP 5: The whole calendar, drawn as a Grid with 7 squares per row.
// stackOnMobile={false} keeps the squares in rows on phones too.
function TrialCalendar(props: { trialLength: number; daysUsed: number }) {
  const cells = [];
  for (let day = 1; day <= props.trialLength; day++) {
    cells.push(
      <DayCell
        key={day}
        dayNumber={day}
        isUsed={day <= props.daysUsed}
        isLast={day === props.trialLength}
      />
    );
  }
  return (
    <Grid columns={7} stackOnMobile={false} style={{ gap: 6, rowGap: 6 }}>
      {cells}
    </Grid>
  );
}

// STEP 6: One stat ("128 notes written").
function StatBox(props: { value: string; label: string }) {
  return (
    <Column style={{ alignItems: "center", gap: 2 }}>
      <Heading level={2} style={{ fontSize: 32, textAlign: "center", color: token("colors.primary") }}>
        {props.value}
      </Heading>
      <Text style={{ fontSize: 13, color: token("colors.muted"), textAlign: "center" }}>
        {props.label}
      </Text>
    </Column>
  );
}

// STEP 7: A row in the "what changes" table.
function PlanRow(props: { feature: string; free: string; pro: string }) {
  return (
    <TableRow>
      <TableCell>{props.feature}</TableCell>
      <TableCell style={{ textAlign: "center", color: "#6b7280" }}>{props.free}</TableCell>
      <TableCell style={{ textAlign: "center", fontWeight: 700 }}>{props.pro}</TableCell>
    </TableRow>
  );
}

// STEP 8: Put every piece together into the final email.
export default function TrialEnding(props: TrialEndingProps) {
  const daysLeft = props.trialLength - props.daysUsed;
  const dayWord = daysLeft === 1 ? "day" : "days";

  return (
    <Email
      width={600}
      theme={brand}
      title="Your trial is ending"
      previewText={`${daysLeft} ${dayWord} left in your ${props.planName} trial. Here is what happens on ${props.endDate}.`}
      style={{ gap: 0 }}
    >
      {/* HERO BAND: dark background with the trial calendar */}
      <Section
        tokens={{ colors: { background: "#1f2a37", foreground: "#ffffff" } }}
        style={{ padding: [40, 24], gap: 20 }}
      >
        <Text style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#ff9a82", textAlign: "center" }}>
          {props.planName} trial
        </Text>
        <Heading level={1} style={{ textAlign: "center", color: "#ffffff" }}>
          {daysLeft} {dayWord} left,{" "}
          <Span style={{ color: "#ff9a82", fontStyle: "italic" }}>{props.firstName}</Span>
        </Heading>
        <TrialCalendar trialLength={props.trialLength} daysUsed={props.daysUsed} />
        <Text style={{ fontSize: 14, color: "#9fb0c8", textAlign: "center" }}>
          Your trial ends on {props.endDate}. Each filled square is a day you have used.
        </Text>
      </Section>

      {/* BODY BAND: cream background with white cards */}
      <Section style={{ padding: [24, 16], gap: 16 }}>
        {/* Card 1: what you did */}
        <Column style={{ apply: ["card"] }}>
          <Heading level={2} style={{ fontSize: 20 }}>Look what you built in {props.daysUsed} days</Heading>
          <Row style={{ gap: 8 }}>
            {props.stats.map((stat) => (
              <StatBox key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </Row>
        </Column>

        {/* Card 2: what changes if you do nothing */}
        <Column style={{ apply: ["card"] }}>
          <Heading level={2} style={{ fontSize: 20 }}>What changes on {props.endDate}</Heading>
          <Table style={{ cellPadding: [10, 4], rowBorder: { width: 1, style: "solid", color: token("colors.border") } }}>
            <TableRow header>
              <TableCell>Feature</TableCell>
              <TableCell style={{ textAlign: "center" }}>Free</TableCell>
              <TableCell style={{ textAlign: "center" }}>Pro</TableCell>
            </TableRow>
            <PlanRow feature="Notebooks" free="3" pro="Unlimited" />
            <PlanRow feature="Teammates" free="1" pro="Up to 10" />
            <PlanRow feature="Version history" free="7 days" pro="Forever" />
            <PlanRow feature="Offline mode" free="No" pro="Yes" />
          </Table>
        </Column>

        {/* Card 3: the call to action */}
        <Column style={{ apply: ["card"], alignItems: "center", gap: 12 }}>
          <Heading level={2} style={{ fontSize: 22, textAlign: "center" }}>
            Keep everything you built.
          </Heading>
          <Button href={props.upgradeUrl} style={{ alignSelf: "center" }}>
            Keep {props.planName} for {props.price}
          </Button>
          <Text style={{ fontSize: 13, color: token("colors.muted"), textAlign: "center" }}>
            No surprises: you will only be charged if you choose to continue.
          </Text>
        </Column>
      </Section>

      {/* FOOTER */}
      <Section style={{ padding: [8, 24, 32, 24], gap: 12 }}>
        <Divider style={{ borderTop: { width: 1, style: "solid", color: token("colors.border") } }} />
        <Text style={{ fontSize: 12, color: token("colors.muted"), textAlign: "center" }}>
          Not ready? You can{" "}
          <Link href={props.cancelUrl}>switch to the Free plan</Link> at any time. Nothing is deleted.
        </Text>
        <Text style={{ fontSize: 12, color: token("colors.muted"), textAlign: "center" }}>
          Nimbus Notes, 1 Market Street, San Francisco, CA
        </Text>
      </Section>
    </Email>
  );
}
