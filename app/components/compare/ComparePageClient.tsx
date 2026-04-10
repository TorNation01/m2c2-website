"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CtaLink } from "@/app/components/ui/Button";
import { SectionHeader } from "@/app/components/ui/SectionHeader";
import {
  COMPARISON_ROWS,
  COMPETITOR_COLUMNS,
  type CompetitorId,
  competitorTotalCost,
  formatUsd,
  m2c2ProTotal,
  TCO_COMPETITORS,
} from "./compareData";

function cellClass(content: string, isM2c2Column: boolean): string {
  if (isM2c2Column) {
    return "text-[var(--color-text)]";
  }
  if (content === "✅") return "text-[var(--color-success)]";
  if (content === "❌") return "text-[var(--color-error)]";
  return "text-[var(--color-text-secondary)]";
}

const dakboardLineData = [1, 2, 3, 4, 5].map((year) => ({
  year: `Year ${year}`,
  m2c2: m2c2ProTotal(),
  dakboard: 108 * year,
}));

const chartTooltipStyle = {
  backgroundColor: "rgba(15, 23, 42, 0.95)",
  border: "1px solid rgba(148, 163, 184, 0.25)",
  borderRadius: 8,
  color: "#f8fafc",
};

const WHY_CARDS = [
  {
    title: "Only true AI assistant (Claude-powered Piper)",
    body: "Purpose-built on the mirror — not a bolt-on smart speaker experience.",
  },
  {
    title: "Only face recognition for automatic profile switching",
    body: "Walk up and the mirror adapts to you, hands-free — without passing video to the cloud.",
  },
  {
    title: "Only true privacy — 100% local processing",
    body: "Sensitive flows stay on your hardware; you choose what leaves the house.",
  },
  {
    title: "Only addon marketplace for endless expansion",
    body: "Grow capabilities over time without waiting on a single vendor roadmap.",
  },
  {
    title: "Only no-subscription pricing with full features",
    body: "M2C2 Pro is one-time — no monthly tax to keep the software you already bought.",
  },
];

export function ComparePageClient() {
  const [chartsReady, setChartsReady] = useState(false);
  useEffect(() => {
    queueMicrotask(() => setChartsReady(true));
  }, []);

  const [tcoCompetitor, setTcoCompetitor] = useState<CompetitorId>("dakboard");
  const [tcoYears, setTcoYears] = useState(3);

  const m2Total = m2c2ProTotal();
  const compTotal = competitorTotalCost(tcoCompetitor, tcoYears);
  const tcoMeta = TCO_COMPETITORS.find((c) => c.id === tcoCompetitor)!;

  const savingsLine = useMemo(() => {
    const diff = compTotal - m2Total;
    if (diff > 0) {
      return `You save ${formatUsd(diff)} with M2C2 Pro over ${tcoYears} year${tcoYears === 1 ? "" : "s"} (software vs. the competitor model above).`;
    }
    if (diff < 0) {
      return `Sticker comparison: ${tcoMeta.label} totals ${formatUsd(compTotal)} vs ${formatUsd(m2Total)} for M2C2 Pro — different products; weigh setup, privacy, and mirror fit.`;
    }
    return "Roughly aligned on out-of-pocket software cost — compare features and long-term fit.";
  }, [compTotal, m2Total, tcoMeta.label, tcoYears]);

  const barData = [
    { name: "M2C2 Pro", value: m2Total, fill: "var(--color-primary)" },
    { name: tcoMeta.label, value: compTotal, fill: "rgba(148, 163, 184, 0.35)" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <header className="mx-auto mb-14 max-w-3xl text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
          Compare
        </p>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl md:text-5xl">
          How does M2C2 compare?
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[var(--color-text-secondary)]">
          We looked at every smart display and mirror on the market. Here is how we stack up.
        </p>
      </header>

      <p className="mx-auto mb-6 max-w-3xl text-center text-sm text-[var(--color-text-muted)]">
        Figures reflect typical retail and published pricing; check each vendor for current offers. Feature cells
        summarise common capabilities — your exact setup may vary.
      </p>

      <div className="mb-6 overflow-x-auto rounded-[var(--radius-card)] border border-[var(--color-border)] shadow-[var(--shadow-card)] [-webkit-overflow-scrolling:touch]">
        <table className="w-full min-w-[1040px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
              <th className="sticky left-0 z-20 min-w-[200px] border-r border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-3 pl-4 font-display font-semibold text-[var(--color-text)] sm:p-4">
                Feature
              </th>
              {COMPETITOR_COLUMNS.map((col, i) => (
                <th
                  key={col.id}
                  className={`p-3 font-display font-semibold sm:p-4 ${
                    col.highlight
                      ? "border-x border-[var(--color-border-glow)] bg-[rgba(59,130,246,0.12)] text-[var(--color-primary)]"
                      : "text-[var(--color-text)]"
                  } ${i === 0 ? "min-w-[132px]" : "min-w-[120px]"}`}
                >
                  <span className="block leading-snug">{col.label}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARISON_ROWS.map((row) => (
              <tr
                key={row.label}
                className="border-b border-[var(--color-border)] last:border-0 odd:bg-[rgba(255,255,255,0.02)]"
              >
                <td className="sticky left-0 z-10 border-r border-[var(--color-border)] bg-[var(--color-bg)] p-3 pl-4 font-medium text-[var(--color-text)] sm:p-4">
                  {row.label}
                </td>
                {row.cells.map((cell, idx) => {
                  const isM2 = idx === 0;
                  return (
                    <td
                      key={`${row.label}-${COMPETITOR_COLUMNS[idx].id}`}
                      className={`p-3 align-top sm:p-4 ${
                        isM2
                          ? "border-x border-[var(--color-border-glow)] bg-[rgba(59,130,246,0.08)]"
                          : ""
                      }`}
                    >
                      <span className={`block leading-snug ${cellClass(cell, isM2)}`}>{cell}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mb-20 text-center text-xs text-[var(--color-text-muted)]">
        <span className="text-[var(--color-success)]">✅</span> included / yes ·{" "}
        <span className="text-[var(--color-error)]">❌</span> not included · M2C2 Pro column highlighted
      </p>

      <section className="mb-20 space-y-10">
        <SectionHeader
          eyebrow="Head-to-head"
          title="Honest breakdowns"
          description="We respect what others do well — and we are clear where M2C2 is built for a different job: a real mirror, local privacy, and one-time software pricing."
        />

        <motion.article
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--gradient-card)] p-6 sm:p-8"
        >
          <h3 className="font-display text-xl font-bold text-[var(--color-text)] sm:text-2xl">vs DAKboard</h3>
          <p className="mt-3 text-[var(--color-text-secondary)] leading-relaxed">
            DAKboard is great for simple calendar displays but at $9/month you pay $108 every year forever. M2C2
            Pro costs $49 once and does significantly more.
          </p>
          <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
              <dt className="text-[var(--color-text-muted)]">Cost after 1 year</dt>
              <dd className="mt-1 font-semibold text-[var(--color-text)]">DAKboard {formatUsd(108)} · M2C2 Pro {formatUsd(49)}</dd>
            </div>
            <div className="rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
              <dt className="text-[var(--color-text-muted)]">Cost after 3 years</dt>
              <dd className="mt-1 font-semibold text-[var(--color-text)]">DAKboard {formatUsd(324)} · M2C2 Pro {formatUsd(49)}</dd>
            </div>
          </dl>
          <div className="mt-8 h-[280px] w-full min-w-0">
            {chartsReady ? (
              <ResponsiveContainer width="100%" height="100%" minHeight={280}>
                <LineChart data={dakboardLineData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(148,163,184,0.12)" strokeDasharray="4 4" />
                  <XAxis dataKey="year" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={{ stroke: "rgba(148,163,184,0.2)" }} />
                  <YAxis
                    tick={{ fill: "#94a3b8", fontSize: 12 }}
                    axisLine={{ stroke: "rgba(148,163,184,0.2)" }}
                    tickFormatter={(v) => `$${v}`}
                  />
                  <Tooltip
                    contentStyle={chartTooltipStyle}
                    formatter={(value) => (typeof value === "number" ? formatUsd(value) : String(value ?? ""))}
                  />
                  <Line type="monotone" dataKey="dakboard" name="DAKboard (cumulative)" stroke="#94a3b8" strokeWidth={2} dot={{ r: 3 }} isAnimationActive animationDuration={900} />
                  <Line type="monotone" dataKey="m2c2" name="M2C2 Pro (one-time)" stroke="var(--color-primary)" strokeWidth={2} dot={{ r: 3 }} isAnimationActive animationDuration={900} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center rounded-[var(--radius-button)] border border-dashed border-[var(--color-border)] text-sm text-[var(--color-text-muted)]">
                Loading chart…
              </div>
            )}
          </div>
          <p className="mt-2 text-xs text-[var(--color-text-muted)]">
            DAKboard line shows subscription spend only ({formatUsd(108)}/yr); M2C2 Pro line is the one-time license.
          </p>
        </motion.article>

        {[
          {
            title: "vs MagicMirror²",
            body: "MagicMirror² is free and open source but requires significant technical knowledge to set up and maintain. No touch support, no face recognition, no voice AI, no official support. Great if you are a developer. M2C2 is built on top of what MagicMirror² started and takes it to a completely different level.",
          },
          {
            title: "vs Amazon Echo Show 15",
            body: "The Echo Show 15 is a great Amazon device but it is not a mirror, cannot be wall-mounted as a mirror, sends your requests and smart-home state to Amazon’s cloud, and costs $320 before you have a mirror. With M2C2 you get a real mirror with far more mirror-native features and data that stays on your hardware.",
          },
          {
            title: "vs Skylight Calendar",
            body: "Skylight does one thing well — it shows a family calendar. M2C2 does that and dozens of other mirror-native jobs. Skylight charges $39/year after purchase. M2C2 never charges again after your one-time Pro license.",
          },
          {
            title: "vs generic smart mirror kits",
            body: "Generic kits give you the hardware but no finished product experience. You still need to build everything yourself. M2C2 includes polished software, ongoing updates, and support — designed to pair with hardware kits or your own build.",
          },
        ].map((block, i) => (
          <motion.article
            key={block.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.04 }}
            className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--gradient-card)] p-6 sm:p-8"
          >
            <h3 className="font-display text-xl font-bold text-[var(--color-text)] sm:text-2xl">{block.title}</h3>
            <p className="mt-3 text-[var(--color-text-secondary)] leading-relaxed">{block.body}</p>
          </motion.article>
        ))}
      </section>

      <section className="mb-20 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 sm:p-8">
        <SectionHeader
          align="left"
          eyebrow="Calculator"
          title="Total cost of ownership"
          description="Pick a competitor model and how many years you plan to keep it. We compare M2C2 Pro’s one-time license to typical published pricing — not a perfect apples-to-apples for every home, but a useful sanity check."
        />

        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end">
          <label className="flex flex-1 flex-col gap-2 text-sm font-medium text-[var(--color-text)]">
            Competitor
            <select
              value={tcoCompetitor}
              onChange={(e) => setTcoCompetitor(e.target.value as CompetitorId)}
              className="rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-glow)]"
            >
              {TCO_COMPETITORS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-1 flex-col gap-2 text-sm font-medium text-[var(--color-text)]">
            Years of use
            <select
              value={tcoYears}
              onChange={(e) => setTcoYears(Number(e.target.value))}
              className="rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-glow)]"
            >
              {[1, 2, 3, 4, 5].map((y) => (
                <option key={y} value={y}>
                  {y} year{y === 1 ? "" : "s"}
                </option>
              ))}
            </select>
          </label>
        </div>

        {tcoMeta.footnote ? (
          <p className="mt-4 text-xs text-[var(--color-text-muted)]">{tcoMeta.footnote}</p>
        ) : null}

        <motion.p
          key={`${tcoCompetitor}-${tcoYears}-${savingsLine}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-6 text-lg font-semibold text-[var(--color-text)]"
        >
          {savingsLine}
        </motion.p>

        <div className="mt-8 h-[220px] w-full min-w-0">
          {chartsReady ? (
            <ResponsiveContainer width="100%" height="100%" minHeight={220}>
              <BarChart
                key={`bar-${tcoCompetitor}-${tcoYears}`}
                data={barData}
                layout="vertical"
                margin={{ top: 8, right: 24, left: 8, bottom: 8 }}
              >
                <CartesianGrid stroke="rgba(148,163,184,0.12)" strokeDasharray="4 4" horizontal={false} />
                <XAxis type="number" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={{ stroke: "rgba(148,163,184,0.2)" }} tickFormatter={(v) => `$${v}`} />
                <YAxis type="category" dataKey="name" width={148} tick={{ fill: "#e2e8f0", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={chartTooltipStyle}
                  formatter={(value) => (typeof value === "number" ? formatUsd(value) : String(value ?? ""))}
                />
                <Bar dataKey="value" radius={[0, 6, 6, 0]} isAnimationActive animationDuration={800} animationEasing="ease-out">
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${entry.name}-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center rounded-[var(--radius-button)] border border-dashed border-[var(--color-border)] text-sm text-[var(--color-text-muted)]">
              Loading chart…
            </div>
          )}
        </div>
      </section>

      <section className="mb-20">
        <SectionHeader
          title="Why M2C2 wins"
          description="Five things you only get when the product is built for mirrors first — not tablets bolted to a wall."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--gradient-card)] p-5"
            >
              <p className="text-lg" aria-hidden>
                🏆
              </p>
              <h3 className="mt-2 font-display text-lg font-bold text-[var(--color-text)]">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">{card.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="rounded-[var(--radius-card)] border border-[var(--color-border-glow)] bg-[var(--gradient-card)] px-6 py-10 text-center">
        <h2 className="font-display text-2xl font-bold text-[var(--color-text)] sm:text-3xl">Make the smart choice</h2>
        <p className="mx-auto mt-3 max-w-xl text-[var(--color-text-secondary)]">
          See Pro, Family, and hardware options — one-time software, no surprise lock-in.
        </p>
        <div className="mt-8 flex justify-center">
          <CtaLink href="/pricing">Make the smart choice →</CtaLink>
        </div>
        <p className="mt-6 text-sm text-[var(--color-text-muted)]">
          Questions?{" "}
          <Link href="/contact" className="text-[var(--color-primary)] underline-offset-4 hover:underline">
            Contact us
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
