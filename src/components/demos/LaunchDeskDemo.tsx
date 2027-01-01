"use client";

import { useMemo, useState } from "react";
import {
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import {
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  FileText,
  ShieldAlert,
  SlidersHorizontal,
} from "lucide-react";
import { DemoShell } from "@/components/DemoShell";

interface Initiative {
  id: string;
  name: string;
  impact: number;
  riskReduction: number;
  aiLeverage: number;
  confidence: number;
  effort: number;
  owner: string;
}

const INITIATIVES: Initiative[] = [
  {
    id: "INI-1",
    name: "Rework Queue Lock & Payout Guard",
    impact: 9,
    riskReduction: 10,
    aiLeverage: 4,
    confidence: 9,
    effort: 3,
    owner: "Platform + Billing",
  },
  {
    id: "INI-2",
    name: "Blob-Storage Payload Offload",
    impact: 9,
    riskReduction: 8,
    aiLeverage: 3,
    confidence: 9,
    effort: 4,
    owner: "Backend Infra",
  },
  {
    id: "INI-3",
    name: "Heavy-Metadata Isolated Viewer",
    impact: 8,
    riskReduction: 9,
    aiLeverage: 4,
    confidence: 8,
    effort: 5,
    owner: "Frontend + QA",
  },
  {
    id: "INI-4",
    name: "AI Discovery Theme Dashboard",
    impact: 8,
    riskReduction: 6,
    aiLeverage: 9,
    confidence: 8,
    effort: 5,
    owner: "AI PM + Data",
  },
  {
    id: "INI-5",
    name: "HITL SpecCopilot PRD Exporter",
    impact: 7,
    riskReduction: 6,
    aiLeverage: 9,
    confidence: 8,
    effort: 4,
    owner: "AI PM",
  },
  {
    id: "INI-6",
    name: "Unified Superset Cohort Presets",
    impact: 7,
    riskReduction: 5,
    aiLeverage: 5,
    confidence: 9,
    effort: 3,
    owner: "Analytics",
  },
  {
    id: "INI-7",
    name: "Full Autonomous Multi-Agent Triage",
    impact: 8,
    riskReduction: 3,
    aiLeverage: 10,
    confidence: 4,
    effort: 9,
    owner: "R&D",
  },
];

interface GateCheck {
  id: string;
  label: string;
  category: "Quality" | "Reliability" | "Compliance" | "Comms";
  blocker: boolean;
  passed: boolean;
}

const INITIAL_GATES: GateCheck[] = [
  { id: "g1", label: "Automated CI regression suite ≥ 98% pass", category: "Quality", blocker: true, passed: true },
  { id: "g2", label: "Zero open P0 / P1 defects in release branch", category: "Quality", blocker: true, passed: true },
  { id: "g3", label: "Submit API p95 latency verified < 5s in staging", category: "Reliability", blocker: true, passed: true },
  { id: "g4", label: "Rollback plan & feature flag kill-switch tested", category: "Reliability", blocker: true, passed: true },
  { id: "g5", label: "Datadog & Elasticsearch alert thresholds active", category: "Reliability", blocker: false, passed: true },
  { id: "g6", label: "Human review gate enforced on consequential AI steps", category: "Compliance", blocker: true, passed: true },
  { id: "g7", label: "UAT sign-off received from delivery stakeholders", category: "Comms", blocker: false, passed: false },
  { id: "g8", label: "Weekly release note & risk summary published", category: "Comms", blocker: false, passed: true },
];

interface RaidItem {
  id: string;
  type: "Risk" | "Assumption" | "Issue" | "Dependency";
  severity: "High" | "Medium" | "Low";
  summary: string;
  owner: string;
  mitigation: string;
}

const RAID_ITEMS: RaidItem[] = [
  {
    id: "R-01",
    type: "Risk",
    severity: "High",
    summary: "Heavy-metadata scans exceed client viewer timeout budget.",
    owner: "Frontend Lead",
    mitigation: "Route >25MB headers to isolated viewer with progressive tiles.",
  },
  {
    id: "D-02",
    type: "Dependency",
    severity: "High",
    summary: "Object-storage signed URL TTL policy requires DevOps approval.",
    owner: "Infra / DevOps",
    mitigation: "Track blocker in daily stand-up; keep feature flag off until approved.",
  },
  {
    id: "A-03",
    type: "Assumption",
    severity: "Medium",
    summary: "QA reviewers will adopt structured rejection reason codes in 1 sprint.",
    owner: "QA Lead",
    mitigation: "Provide 5-minute walkthrough + measure completion rate week 1.",
  },
  {
    id: "I-04",
    type: "Issue",
    severity: "Medium",
    summary: "Metric definition mismatch between Superset deck and Jira filter.",
    owner: "Analytics PM",
    mitigation: "Publish canonical glossary tooltips inside dashboard headers.",
  },
  {
    id: "R-05",
    type: "Risk",
    severity: "Low",
    summary: "LLM summary tone drifts across weekly stakeholder drafts.",
    owner: "AI PM",
    mitigation: "Pin Prompt v2 template + require human review before send.",
  },
];

export function LaunchDeskDemo() {
  const [tab, setTab] = useState<"scorecard" | "gate" | "raid" | "report">("scorecard");
  const [weights, setWeights] = useState({
    impact: 35,
    risk: 30,
    ai: 20,
    confidence: 15,
  });
  const [gates, setGates] = useState<GateCheck[]>(INITIAL_GATES);
  const [raidFilter, setRaidFilter] = useState<"All" | RaidItem["type"]>("All");
  const [copied, setCopied] = useState(false);

  const ranked = useMemo(() => {
    const totalW = weights.impact + weights.risk + weights.ai + weights.confidence || 1;
    return INITIATIVES.map((item) => {
      const weightedValue =
        (item.impact * weights.impact +
          item.riskReduction * weights.risk +
          item.aiLeverage * weights.ai +
          item.confidence * weights.confidence) /
        totalW;
      const score = Number(((weightedValue / item.effort) * 10).toFixed(1));
      return { ...item, score, weightedValue: Number(weightedValue.toFixed(1)) };
    }).sort((a, b) => b.score - a.score);
  }, [weights]);

  const gateDecision = useMemo(() => {
    const failedBlockers = gates.filter((g) => g.blocker && !g.passed);
    const failedNonBlockers = gates.filter((g) => !g.blocker && !g.passed);
    const passedCount = gates.filter((g) => g.passed).length;
    if (failedBlockers.length > 0) {
      return { label: "NO-GO", color: "text-rose-300 border-rose-400/35 bg-rose-400/10", passedCount };
    }
    if (failedNonBlockers.length > 0) {
      return {
        label: "CONDITIONAL GO",
        color: "text-amber-200 border-amber-400/35 bg-amber-400/10",
        passedCount,
      };
    }
    return {
      label: "GO FOR RELEASE",
      color: "text-emerald-300 border-emerald-400/35 bg-emerald-400/10",
      passedCount,
    };
  }, [gates]);

  const filteredRaid = useMemo(
    () => (raidFilter === "All" ? RAID_ITEMS : RAID_ITEMS.filter((r) => r.type === raidFilter)),
    [raidFilter]
  );

  const executiveReport = useMemo(() => {
    const top3 = ranked.slice(0, 3);
    const highRisks = RAID_ITEMS.filter((r) => r.severity === "High");
    return [
      `# Weekly Release & TPM Status Report`,
      `**Release Decision:** ${gateDecision.label} (${gateDecision.passedCount}/${gates.length} checks passed)`,
      `**Scorecard Weights:** Impact ${weights.impact}% · Risk ${weights.risk}% · AI Leverage ${weights.ai}% · Confidence ${weights.confidence}%`,
      ``,
      `## Top-Ranked Initiatives`,
      ...top3.map((i, idx) => `${idx + 1}. **${i.name}** (Score: ${i.score} | Owner: ${i.owner})`),
      ``,
      `## High-Severity RAID Items`,
      ...highRisks.map((r) => `- **[${r.id} · ${r.type}]** ${r.summary} *(Owner: ${r.owner} — ${r.mitigation})*`),
      ``,
      `## Decisions Needed`,
      ...gates
        .filter((g) => !g.passed)
        .map((g) => `- [ ] Clear ${g.blocker ? "BLOCKER" : "follow-up"}: ${g.label}`),
      gates.every((g) => g.passed) ? `- No open blockers — cleared for production window.` : ``,
    ]
      .filter((line) => line !== "")
      .join("\n");
  }, [ranked, gateDecision, gates, weights]);

  const handleCopyReport = async () => {
    await navigator.clipboard.writeText(executiveReport);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <DemoShell
      index="04"
      title="LaunchDesk — Release Go/No-Go & Prioritisation Centre"
      subtitle="Weighted backlog scorecard, Impact-vs-Effort chart, release Go/No-Go gate, RAID log, and one-click executive status report."
      caseStudyHref="/work/launchdesk-delivery"
      disclaimer="Illustrative multi-team launch simulation modelled on real acting-TPM habits—contains no confidential employer roadmaps."
    >
      {/* Tabs */}
      <div className="mb-6 flex flex-wrap gap-2 border-b border-border-subtle pb-4">
        {[
          { id: "scorecard", label: "Prioritisation Scorecard", icon: SlidersHorizontal },
          { id: "gate", label: `Go/No-Go Gate (${gateDecision.label})`, icon: ClipboardCheck },
          { id: "raid", label: "RAID Log", icon: ShieldAlert },
          { id: "report", label: "Exec Status Report", icon: FileText },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-colors ${
                active
                  ? "bg-accent text-[#061021]"
                  : "border border-border-subtle bg-surface text-ink-secondary hover:border-accent/40 hover:text-ink-primary"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {tab === "scorecard" && (
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Sliders */}
            <div className="surface-card rounded-2xl p-6 lg:col-span-5">
              <h2 className="text-sm font-semibold text-ink-primary">
                Adjust Scoring Weights
              </h2>
              <p className="mt-1 text-xs text-ink-muted">
                Drag sliders to watch initiatives re-rank transparently in real time.
              </p>

              <div className="mt-5 space-y-4">
                {[
                  { key: "impact" as const, label: "User & Business Impact" },
                  { key: "risk" as const, label: "Cost / Reliability Risk Reduction" },
                  { key: "ai" as const, label: "AI Platform Leverage" },
                  { key: "confidence" as const, label: "Evidence Confidence" },
                ].map((slider) => (
                  <label key={slider.key} className="block">
                    <div className="flex justify-between text-xs">
                      <span className="text-ink-secondary">{slider.label}</span>
                      <span className="font-mono font-medium text-accent-bright">
                        {weights[slider.key]}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={60}
                      step={5}
                      value={weights[slider.key]}
                      onChange={(e) =>
                        setWeights((prev) => ({
                          ...prev,
                          [slider.key]: Number(e.target.value),
                        }))
                      }
                      className="mt-2 w-full accent-[#6e9bff]"
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Scatter Chart */}
            <div className="surface-card rounded-2xl p-6 lg:col-span-7">
              <h2 className="text-sm font-semibold text-ink-primary">
                Weighted Value vs. Effort Matrix
              </h2>
              <p className="mt-1 text-xs text-ink-muted">
                Top-left quadrant = high-value quick wins (low effort, high score)
              </p>
              <div className="mt-4 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 10, right: 16, bottom: 10, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                    <XAxis
                      type="number"
                      dataKey="effort"
                      name="Effort"
                      domain={[1, 10]}
                      tick={{ fill: "#8b9ab5", fontSize: 11 }}
                      label={{ value: "Effort →", position: "insideBottomRight", fill: "#8b9ab5", fontSize: 11 }}
                    />
                    <YAxis
                      type="number"
                      dataKey="weightedValue"
                      name="Value"
                      domain={[3, 10]}
                      tick={{ fill: "#8b9ab5", fontSize: 11 }}
                      label={{ value: "Value", angle: -90, position: "insideLeft", fill: "#8b9ab5", fontSize: 11 }}
                    />
                    <ZAxis type="number" dataKey="score" range={[80, 260]} />
                    <Tooltip
                      cursor={{ strokeDasharray: "3 3" }}
                      contentStyle={{
                        backgroundColor: "#0d1424",
                        border: "1px solid rgba(110, 155, 255, 0.35)",
                        borderRadius: "10px",
                        color: "#f1f5ff",
                        fontSize: "12px",
                      }}
                      formatter={(val: number, name: string) => [val, name]}
                    />
                    <Scatter data={ranked} fill="#6e9bff" />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Ranked Table */}
          <div className="surface-card overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border-subtle bg-canvas/70 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  <tr>
                    <th className="px-4 py-3">Rank</th>
                    <th className="px-4 py-3">Initiative</th>
                    <th className="px-4 py-3">Owner</th>
                    <th className="px-4 py-3">Weighted Value</th>
                    <th className="px-4 py-3">Effort</th>
                    <th className="px-4 py-3">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {ranked.map((item, idx) => (
                    <tr key={item.id} className="hover:bg-surface-hover">
                      <td className="px-4 py-3 font-mono text-accent">#{idx + 1}</td>
                      <td className="px-4 py-3 font-medium text-ink-primary">{item.name}</td>
                      <td className="px-4 py-3 text-ink-muted">{item.owner}</td>
                      <td className="px-4 py-3 font-mono text-ink-secondary">
                        {item.weightedValue}
                      </td>
                      <td className="px-4 py-3 font-mono text-ink-secondary">{item.effort}/10</td>
                      <td className="px-4 py-3 font-mono font-semibold text-accent-bright">
                        {item.score}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === "gate" && (
        <div className="space-y-6">
          <div className="surface-card flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Bi-Weekly Release Gate Status
              </p>
              <p className="mt-1 text-sm text-ink-secondary">
                {gateDecision.passedCount} of {gates.length} criteria passing. Any failed blocker triggers NO-GO.
              </p>
            </div>
            <span
              className={`inline-flex w-fit items-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-semibold tracking-wider ${gateDecision.color}`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {gateDecision.label}
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {gates.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() =>
                  setGates((prev) =>
                    prev.map((item) =>
                      item.id === g.id ? { ...item, passed: !item.passed } : item
                    )
                  )
                }
                className={`surface-card flex items-start justify-between gap-3 rounded-xl p-4 text-left transition-colors ${
                  g.passed ? "border-emerald-400/25" : g.blocker ? "border-rose-400/40 bg-rose-400/5" : "border-amber-400/30"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {g.category}
                    </span>
                    {g.blocker && (
                      <span className="rounded bg-rose-400/10 px-1.5 py-0.5 font-mono text-[9px] uppercase text-rose-300">
                        Blocker
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-medium text-ink-primary">{g.label}</p>
                </div>
                <span
                  className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                    g.passed
                      ? "border-emerald-400 bg-emerald-400/20 text-emerald-300"
                      : "border-border-subtle bg-canvas"
                  }`}
                >
                  {g.passed && <Check className="h-3.5 w-3.5" />}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === "raid" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(["All", "Risk", "Assumption", "Issue", "Dependency"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setRaidFilter(type)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  raidFilter === type
                    ? "border-accent/50 bg-accent-soft text-accent-bright"
                    : "border-border-subtle bg-surface text-ink-muted hover:text-ink-primary"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="surface-card overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border-subtle bg-canvas/70 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Severity</th>
                    <th className="px-4 py-3">Summary</th>
                    <th className="px-4 py-3">Owner</th>
                    <th className="px-4 py-3">Mitigation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {filteredRaid.map((r) => (
                    <tr key={r.id} className="hover:bg-surface-hover">
                      <td className="px-4 py-3 font-mono text-accent-bright">{r.id}</td>
                      <td className="px-4 py-3 text-ink-secondary">{r.type}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                            r.severity === "High"
                              ? "border-rose-400/30 bg-rose-400/10 text-rose-300"
                              : r.severity === "Medium"
                              ? "border-amber-400/30 bg-amber-400/10 text-amber-200"
                              : "border-slate-400/25 bg-slate-400/10 text-ink-muted"
                          }`}
                        >
                          {r.severity}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-ink-primary">{r.summary}</td>
                      <td className="px-4 py-3 text-ink-muted">{r.owner}</td>
                      <td className="px-4 py-3 text-ink-secondary">{r.mitigation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === "report" && (
        <div className="surface-card rounded-2xl p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-ink-primary">
                Auto-Generated Weekly Executive Report
              </h2>
              <p className="mt-0.5 text-xs text-ink-muted">
                Reflects your live scorecard weights, Go/No-Go checklist, and high-severity RAID items.
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyReport}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-[#061021] hover:bg-accent-bright"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied Markdown" : "Copy Report"}
            </button>
          </div>
          <pre className="overflow-x-auto rounded-xl border border-border-subtle bg-canvas p-5 font-mono text-xs leading-relaxed text-ink-secondary">
            {executiveReport}
          </pre>
        </div>
      )}
    </DemoShell>
  );
}
