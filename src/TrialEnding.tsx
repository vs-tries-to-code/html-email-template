// STEP 1: Import the building blocks from Hyper Elements.
import {
  Button, Column, Email, Grid, Heading, Link, Row, Section, Span, Text,
} from "@hyper-elements/react";
import { brand, palette } from "./theme";

// STEP 2: Describe the data the email needs.
// A real app would fill these in from its database.
export interface Benefit {
  title: string;
  text: string;
  icon: string; // one symbol, drawn inside a colored circle
  circle: string; // circle color
  iconColor: string; // symbol color
}

export interface TrialEndingProps {
  firstName: string;
  productName: string; // e.g. "Nimbus Notes"
  planName: string; // e.g. "Nimbus Pro"
  tierName: string; // e.g. "Pro"
  timeLeft: { days: number; hours: number; minutes: number; seconds: number };
  endDate: string; // e.g. "Dec 2"
  price: string; // e.g. "$9 / month"
  upgradeUrl: string;
  cancelUrl: string;
  privacyUrl: string;
  contactUrl: string;
  stats: { value: string; label: string }[]; // what the person did during the trial
  benefits: Benefit[]; // shown as a 2 x 2 grid
}

// STEP 3: Sample data so the template renders by itself.
export const sampleData: TrialEndingProps = {
  firstName: "Ada",
  productName: "Nimbus Notes",
  planName: "Nimbus Pro",
  tierName: "Pro",
  timeLeft: { days: 3, hours: 4, minutes: 22, seconds: 51 },
  endDate: "Dec 2",
  price: "$9 / month",
  upgradeUrl: "https://example.com/upgrade",
  cancelUrl: "https://example.com/cancel",
  privacyUrl: "https://example.com/privacy",
  contactUrl: "https://example.com/contact",
  stats: [
    { value: "128", label: "notes written" },
    { value: "9", label: "notebooks made" },
    { value: "3", label: "teammates invited" },
  ],
  benefits: [
    {
      title: "Unlimited notebooks",
      text: "Free keeps 3. Pro lets every project, class and idea have its own home.",
      icon: "∞", // infinity
      circle: palette.stone,
      iconColor: palette.ink,
    },
    {
      title: "Work with your team",
      text: "Invite up to 10 teammates and edit shared notebooks together.",
      icon: "☺", // smiley
      circle: palette.sage,
      iconColor: palette.ink,
    },
    {
      title: "Version history, forever",
      text: "Free keeps 7 days. Pro lets you roll back any note to any moment.",
      icon: "↺", // anticlockwise arrow
      circle: palette.cyan,
      iconColor: palette.ink,
    },
    {
      title: "Offline mode",
      text: "Keep writing on a plane or a train. Your notes sync when you are back online.",
      icon: "↓", // down arrow
      circle: palette.indigo,
      iconColor: "#ffffff",
    },
  ],
};

// Small helper: 3 -> "03".
function pad(n: number) {
  return String(n).padStart(2, "0");
}

// STEP 4: One countdown tile ("03" with "DAYS" under it).
// Widths: 4 tiles x 118 + 3 colons x 24 = 544, the width of the hero's content.
const TILE_WIDTH = 118;
const COLON_WIDTH = 24;

function CountdownUnit(props: { value: number; label: string }) {
  return (
    <Column style={{ width: TILE_WIDTH, gap: 10 }}>
      <Column style={{ apply: ["countdownTile"] }}>
        <Heading level={2} style={{ apply: ["countdownNumber"] }}>
          {pad(props.value)}
        </Heading>
      </Column>
      <Text
        style={{
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: 2,
          textAlign: "center",
          color: palette.sage,
        }}
      >
        {props.label}
      </Text>
    </Column>
  );
}

// The yellow ":" between two tiles. The top padding centers it on the tile
// (tile height is about 88px, the colon is 40px tall).
function CountdownColon() {
  return (
    <Column style={{ width: COLON_WIDTH, padding: [24, 0, 0, 0] }}>
      <Heading
        level={2}
        style={{ fontSize: 40, lineHeight: 1, textAlign: "center", color: palette.yellow }}
      >
        :
      </Heading>
    </Column>
  );
}

// STEP 5: One stat ("128 notes written").
function StatBox(props: { value: string; label: string }) {
  return (
    <Column style={{ alignItems: "center", gap: 6 }}>
      <Heading level={2} style={{ fontSize: 44, lineHeight: 1, textAlign: "center", color: palette.ink }}>
        {props.value}
      </Heading>
      <Text style={{ fontSize: 13, textAlign: "center", color: palette.ink }}>{props.label}</Text>
    </Column>
  );
}

// STEP 6: One benefit ("Unlimited notebooks") with its icon circle.
function BenefitItem(props: { benefit: Benefit }) {
  const b = props.benefit;
  return (
    <Column style={{ alignItems: "center", gap: 10 }}>
      <Column
        style={{
          width: 56,
          padding: [14, 0],
          borderRadius: 999,
          backgroundColor: b.circle,
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 22, lineHeight: 1.27, fontWeight: 700, textAlign: "center", color: b.iconColor }}>
          {b.icon}
        </Text>
      </Column>
      <Text style={{ fontSize: 16, fontWeight: 700, textAlign: "center", color: palette.ink }}>{b.title}</Text>
      <Text style={{ fontSize: 14, lineHeight: 1.5, textAlign: "center", color: palette.taupe }}>{b.text}</Text>
    </Column>
  );
}

// STEP 7: Put every piece together into the final email.
export default function TrialEnding(props: TrialEndingProps) {
  const t = props.timeLeft;
  const previewLead =
    t.days > 0
      ? `${t.days} ${t.days === 1 ? "day" : "days"} left`
      : `${t.hours} ${t.hours === 1 ? "hour" : "hours"} left`;

  return (
    <Email
      width={600}
      theme={brand}
      title="Your trial is ending"
      previewText={`${previewLead} in your ${props.planName} trial. Here is what happens on ${props.endDate}.`}
      style={{ gap: 0 }}
    >
      {/* LOGO: on the light background */}
      <Section style={{ padding: [28, 28, 24, 28], gap: 0 }}>
        <Heading level={3} style={{ fontSize: 20, textAlign: "center", color: palette.ink }}>
          <Span style={{ color: palette.indigo }}>{"■"}</Span> {props.productName}
        </Heading>
      </Section>

      {/* HERO: dark band with the live countdown */}
      <Section
        tokens={{ colors: { background: palette.ink, foreground: "#ffffff" } }}
        style={{ padding: [36, 28, 40, 28], gap: 22 }}
      >
        <Text
          style={{
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 2.5,
            textTransform: "uppercase",
            textAlign: "center",
            color: palette.yellow,
          }}
        >
          Your {props.tierName} trial ends in
        </Text>
        {/* 7 columns: tile : tile : tile : tile. stackOnMobile={false} keeps them in one row on phones */}
        <Row stackOnMobile={false}>
          <CountdownUnit value={t.days} label="DAYS" />
          <CountdownColon />
          <CountdownUnit value={t.hours} label="HOURS" />
          <CountdownColon />
          <CountdownUnit value={t.minutes} label="MINUTES" />
          <CountdownColon />
          <CountdownUnit value={t.seconds} label="SECONDS" />
        </Row>
        <Heading level={1} style={{ textAlign: "center", color: "#ffffff" }}>
          Your trial ends soon, {props.firstName}
        </Heading>
      </Section>

      {/* INTRO + BUTTON: on the light background */}
      <Section style={{ padding: [28, 56, 36, 56], gap: 16 }}>
        <Text style={{ textAlign: "center" }}>
          Your {props.planName} trial ends on <Span style={{ fontWeight: 700 }}>{props.endDate}</Span>. After that
          you move to the Free plan. Nothing is deleted, but {props.tierName} features pause.
        </Text>
        <Button href={props.upgradeUrl} style={{ alignSelf: "center" }}>
          Keep {props.planName}
        </Button>
        <Text style={{ fontSize: 13, textAlign: "center", color: palette.taupe }}>
          {props.price}. Cancel anytime.
        </Text>
      </Section>

      {/* STATS: teal-grey band */}
      <Section
        tokens={{ colors: { background: palette.sage, foreground: palette.ink } }}
        style={{ padding: [28, 24], gap: 16 }}
      >
        <Text
          style={{
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: "uppercase",
            textAlign: "center",
            color: palette.ink,
          }}
        >
          Your trial so far
        </Text>
        <Grid columns={3} stackOnMobile={false} style={{ gap: 12 }}>
          {props.stats.map((stat) => (
            <StatBox key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </Grid>
      </Section>

      {/* WHY KEEP PRO: 2 x 2 grid */}
      <Section style={{ padding: [48, 36, 12, 36], gap: 30 }}>
        <Column style={{ gap: 8 }}>
          <Heading level={2} style={{ fontSize: 30, textAlign: "center", color: palette.ink }}>
            Why keep {props.tierName}?
          </Heading>
          <Text style={{ fontSize: 15, textAlign: "center", color: palette.taupe }}>
            With {props.planName}, you can:
          </Text>
        </Column>
        <Grid columns={2} style={{ gap: 28, rowGap: 32 }}>
          {props.benefits.map((benefit) => (
            <BenefitItem key={benefit.title} benefit={benefit} />
          ))}
        </Grid>
      </Section>

      {/* SECOND CALL TO ACTION */}
      <Section style={{ padding: [24, 36, 48, 36], gap: 16 }}>
        <Text style={{ textAlign: "center" }}>
          To keep your notebooks and team, upgrade before <Span style={{ fontWeight: 700 }}>{props.endDate}</Span>.
        </Text>
        <Button href={props.upgradeUrl} style={{ alignSelf: "center" }}>
          Keep {props.planName}
        </Button>
        <Text style={{ fontSize: 13, fontStyle: "italic", textAlign: "center", color: palette.taupe }}>
          No surprises: you are only charged if you choose to continue.
        </Text>
      </Section>

      {/* FOOTER: dark band to bookend the hero */}
      <Section
        tokens={{ colors: { background: palette.taupe, foreground: palette.stone } }}
        style={{ padding: [32, 28, 40, 28], gap: 14 }}
      >
        <Text style={{ fontSize: 14, textAlign: "center", color: palette.stone }}>
          Not ready? You can{" "}
          <Link href={props.cancelUrl} style={{ color: palette.cyan }}>
            switch to the Free plan
          </Link>{" "}
          at any time.
        </Text>
        <Text style={{ fontSize: 12, lineHeight: 1.6, textAlign: "center", color: palette.sage }}>
          {props.productName}, Inc. All rights reserved.
        </Text>
        <Text style={{ fontSize: 12, lineHeight: 1.6, textAlign: "center", color: palette.sage }}>
          1 Market Street, San Francisco, CA
        </Text>
        <Text style={{ fontSize: 12, textAlign: "center", color: palette.sage }}>
          <Link href={props.privacyUrl} style={{ color: palette.cyan }}>
            Privacy policy
          </Link>{" "}
          {" | "}
          <Link href={props.contactUrl} style={{ color: palette.cyan }}>
            Contact us
          </Link>
        </Text>
      </Section>
    </Email>
  );
}
