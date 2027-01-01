"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ListFilter,
  Search,
  X,
} from "lucide-react";
import { DemoShell } from "@/components/DemoShell";

type Severity = "Critical" | "High" | "Medium" | "Low";
type ProductArea =
  | "Annotation Queue"
  | "Submit API"
  | "Reporting & Analytics"
  | "Image Viewer";
type Channel = "Annotator Flag" | "QA Audit" | "Client Ticket" | "Datadog Alert";

interface FeedbackRecord {
  id: string;
  week: string;
  area: ProductArea;
  theme: string;
  severity: Severity;
  channel: Channel;
  confidence: number;
  sentiment: "Negative" | "Neutral" | "Positive";
  summary: string;
  evidenceQuote: string;
  recommendedAction: string;
}

const SYNTHETIC_RECORDS: FeedbackRecord[] = [
  {
    id: "EV-101",
    week: "W1",
    area: "Annotation Queue",
    theme: "Rework Routing Loop",
    severity: "Critical",
    channel: "QA Audit",
    confidence: 0.94,
    sentiment: "Negative",
    summary: "Reworked task re-appeared in open queue after QA rejection.",
    evidenceQuote: "Task #4821 returned to unassigned pool instead of original reviewer queue.",
    recommendedAction: "Enforce terminal state transition before queue re-entry + idempotent payout key.",
  },
  {
    id: "EV-102",
    week: "W1",
    area: "Submit API",
    theme: "Payload Latency Spike",
    severity: "Critical",
    channel: "Datadog Alert",
    confidence: 0.96,
    sentiment: "Negative",
    summary: "Submit p95 crossed 14s when inline JSON attachments exceeded 8MB.",
    evidenceQuote: "POST /v2/annotations/submit timed out for 6 batch submissions in EU cluster.",
    recommendedAction: "Upload binary payloads to object storage and send signed URL references.",
  },
  {
    id: "EV-103",
    week: "W1",
    area: "Image Viewer",
    theme: "Heavy Metadata Render",
    severity: "High",
    channel: "Client Ticket",
    confidence: 0.89,
    sentiment: "Negative",
    summary: "DICOM/TIFF files with dense headers froze the main annotation tab.",
    evidenceQuote: "Reviewer browser crashed after opening 3 consecutive multi-layer medical images.",
    recommendedAction: "Route heavy-metadata files to a dedicated lightweight web viewer.",
  },
  {
    id: "EV-104",
    week: "W1",
    area: "Reporting & Analytics",
    theme: "Slow Weekly Rollup",
    severity: "Medium",
    channel: "Annotator Flag",
    confidence: 0.82,
    sentiment: "Neutral",
    summary: "PMs export CSVs manually to compare pass-rate by project cohort.",
    evidenceQuote: "Weekly QA summary requires stitching 3 separate project tabs together.",
    recommendedAction: "Expose unified Superset cohort view with saved filter presets.",
  },
  {
    id: "EV-105",
    week: "W2",
    area: "Annotation Queue",
    theme: "Rework Routing Loop",
    severity: "Critical",
    channel: "Client Ticket",
    confidence: 0.92,
    sentiment: "Negative",
    summary: "Duplicate billing flag raised during monthly reconciliation.",
    evidenceQuote: "Two annotator payouts mapped to one task ID after rework cycle.",
    recommendedAction: "Block payout trigger unless task status is Final-Approved and not previously paid.",
  },
  {
    id: "EV-106",
    week: "W2",
    area: "Submit API",
    theme: "Payload Latency Spike",
    severity: "High",
    channel: "Annotator Flag",
    confidence: 0.88,
    sentiment: "Negative",
    summary: "Double-clicks on slow submit button created duplicate draft records.",
    evidenceQuote: "Spinner runs ~12s with no optimistic lock, causing accidental re-submits.",
    recommendedAction: "Disable button on submit + enforce client-generated request UUID.",
  },
  {
    id: "EV-107",
    week: "W2",
    area: "Reporting & Analytics",
    theme: "Metric Definition Drift",
    severity: "High",
    channel: "QA Audit",
    confidence: 0.86,
    sentiment: "Negative",
    summary: "Delivery and QA counted 'reopened defects' differently in weekly deck.",
    evidenceQuote: "Dashboard showed 94% pass rate while Jira filter showed 88%.",
    recommendedAction: "Publish canonical metric dictionary inside dashboard header tooltips.",
  },
  {
    id: "EV-108",
    week: "W2",
    area: "Image Viewer",
    theme: "Keyboard Shortcut Gap",
    severity: "Low",
    channel: "Annotator Flag",
    confidence: 0.79,
    sentiment: "Neutral",
    summary: "Power annotators want zoom/next-slice hotkeys for faster reviews.",
    evidenceQuote: "Switching between mouse zoom and label box slows throughput per batch.",
    recommendedAction: "Add optional hotkey bindings behind user preference toggle.",
  },
  {
    id: "EV-109",
    week: "W3",
    area: "Annotation Queue",
    theme: "Clearer Guideline Diffs",
    severity: "Medium",
    channel: "Annotator Flag",
    confidence: 0.84,
    sentiment: "Neutral",
    summary: "Mid-sprint rubric updates caused inconsistent edge-case tagging.",
    evidenceQuote: "Annotators missed rule v2.3 change embedded in email thread.",
    recommendedAction: "Surface changelog banner inside task UI with one-click acknowledgement.",
  },
  {
    id: "EV-110",
    week: "W3",
    area: "Submit API",
    theme: "Retry UX Clarity",
    severity: "Medium",
    channel: "QA Audit",
    confidence: 0.91,
    sentiment: "Neutral",
    summary: "Failed network submits lacked clear retry-without-loss message.",
    evidenceQuote: "Unclear whether local labels persisted after 504 gateway timeout.",
    recommendedAction: "Add local draft autosave + deterministic retry banner.",
  },
  {
    id: "EV-111",
    week: "W3",
    area: "Image Viewer",
    theme: "Heavy Metadata Render",
    severity: "Critical",
    channel: "Client Ticket",
    confidence: 0.95,
    sentiment: "Negative",
    summary: "High-res healthcare batch blocked UAT sign-off for 48 hours.",
    evidenceQuote: "12 of 40 sample scans failed thumbnail pre-render in legacy view.",
    recommendedAction: "Fast-track isolated web view with progressive tile streaming.",
  },
  {
    id: "EV-112",
    week: "W3",
    area: "Reporting & Analytics",
    theme: "Faster Executive Readouts",
    severity: "Low",
    channel: "QA Audit",
    confidence: 0.9,
    sentiment: "Positive",
    summary: "AI-drafted weekly summaries cut stakeholder prep substantially.",
    evidenceQuote: "Automated draft gave team clean baseline before Friday review.",
    recommendedAction: "Keep mandatory human verification gate before publishing readout.",
  },
  {
    id: "EV-113",
    week: "W4",
    area: "Annotation Queue",
    theme: "Rework Routing Loop",
    severity: "High",
    channel: "QA Audit",
    confidence: 0.93,
    sentiment: "Negative",
    summary: "Two edge-case tasks lacked reason codes during rework handoff.",
    evidenceQuote: "Annotator received rejected task without checklist item that failed.",
    recommendedAction: "Require structured rejection reason before confirming send-back.",
  },
  {
    id: "EV-114",
    week: "W4",
    area: "Submit API",
    theme: "Payload Latency Spike",
    severity: "Low",
    channel: "Datadog Alert",
    confidence: 0.97,
    sentiment: "Positive",
    summary: "Blob-storage URL prototype brought synthetic submit p95 under 4.2s.",
    evidenceQuote: "Test batch of 50 heavy payloads completed with zero 504 timeouts.",
    recommendedAction: "Roll out gradually behind feature flag with p95 alert guardrail.",
  },
  {
    id: "EV-115",
    week: "W4",
    area: "Reporting & Analytics",
    theme: "Metric Definition Drift",
    severity: "Medium",
    channel: "Client Ticket",
    confidence: 0.87,
    sentiment: "Neutral",
    summary: "Stakeholders requested side-by-side cohort pass-rate definitions.",
    evidenceQuote: "New programme manager asked whether rework count excludes test runs.",
    recommendedAction: "Add inline glossary drawer and filter badge for synthetic/test exclusion.",
  },
  {
    id: "EV-116",
    week: "W4",
    area: "Image Viewer",
    theme: "Heavy Metadata Render",
    severity: "Medium",
    channel: "QA Audit",
    confidence: 0.91,
    sentiment: "Positive",
    summary: "Separate web-view prototype rendered 100% of synthetic test scans.",
    evidenceQuote: "Zero tab freezes observed across 40-image stress test.",
    recommendedAction: "Finalize accessibility checks and promote to UAT sign-off.",
  },
];

const SEVERITY_COLORS: Record<Severity, string> = {
  Critical: "#f87171",
  High: "#fbbf24",
  Medium: "#6e9bff",
  Low: "#34d399",
};

const SENTIMENT_COLORS = {
  Negative: "#f87171",
  Neutral: "#6e9bff",
  Positive: "#34d399",
};

const AREAS: ("All" | ProductArea)[] = [
  "All",
  "Annotation Queue",
  "Submit API",
  "Image Viewer",
  "Reporting & Analytics",
];

const SEVERITIES: ("All" | Severity)[] = ["All", "Critical", "High", "Medium", "Low"];
const CHANNELS: ("All" | Channel)[] = [
  "All",
  "Annotator Flag",
  "QA Audit",
  "Client Ticket",
  "Datadog Alert",
];

const TOOLTIP_STYLE = {
  backgroundColor: "#0d1424",
  border: "1px solid rgba(110, 155, 255, 0.35)",
  borderRadius: "10px",
  color: "#f1f5ff",
  fontSize: "12px",
};

export function EvalLensDemo() {
  const [tab, setTab] = useState<"dashboard" | "explorer" | "metrics">("dashboard");
  const [areaFilter, setAreaFilter] = useState<"All" | ProductArea>("All");
  const [severityFilter, setSeverityFilter] = useState<"All" | Severity>("All");
  const [channelFilter, setChannelFilter] = useState<"All" | Channel>("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<FeedbackRecord | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SYNTHETIC_RECORDS.filter((r) => {
      if (areaFilter !== "All" && r.area !== areaFilter) return false;
      if (severityFilter !== "All" && r.severity !== severityFilter) return false;
      if (channelFilter !== "All" && r.channel !== channelFilter) return false;
      if (
        q &&
        !`${r.id} ${r.theme} ${r.summary} ${r.area} ${r.evidenceQuote}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [areaFilter, severityFilter, channelFilter, search]);

  const kpis = useMemo(() => {
    const total = filtered.length;
    const highRisk = filtered.filter(
      (r) => r.severity === "Critical" || r.severity === "High"
    ).length;
    const avgConf =
      total > 0
        ? (filtered.reduce((acc, r) => acc + r.confidence, 0) / total) * 100
        : 0;
    const negative = filtered.filter((r) => r.sentiment === "Negative").length;
    return {
      total,
      highRisk,
      highRiskPct: total ? Math.round((highRisk / total) * 100) : 0,
      avgConf: avgConf.toFixed(1),
      negative,
    };
  }, [filtered]);

  const byAreaData = useMemo(() => {
    const map = new Map<ProductArea, { area: string; Critical: number; High: number; Medium: number; Low: number }>();
    (["Annotation Queue", "Submit API", "Image Viewer", "Reporting & Analytics"] as ProductArea[]).forEach(
      (a) => map.set(a, { area: a.replace("Reporting & Analytics", "Reporting"), Critical: 0, High: 0, Medium: 0, Low: 0 })
    );
    filtered.forEach((r) => {
      const entry = map.get(r.area);
      if (entry) entry[r.severity] += 1;
    });
    return Array.from(map.values());
  }, [filtered]);

  const weeklyTrendData = useMemo(() => {
    return ["W1", "W2", "W3", "W4"].map((w) => {
      const items = filtered.filter((r) => r.week === w);
      const avgConf =
        items.length > 0
          ? Math.round((items.reduce((a, b) => a + b.confidence, 0) / items.length) * 100)
          : 0;
      return {
        week: w,
        Signals: items.length,
        Urgent: items.filter((r) => r.severity === "Critical" || r.severity === "High").length,
        Confidence: avgConf,
      };
    });
  }, [filtered]);

  const sentimentData = useMemo(() => {
    const counts = { Negative: 0, Neutral: 0, Positive: 0 };
    filtered.forEach((r) => {
      counts[r.sentiment] += 1;
    });
    return (Object.keys(counts) as (keyof typeof counts)[])
      .map((name) => ({ name, value: counts[name] }))
      .filter((d) => d.value > 0);
  }, [filtered]);

  const topThemes = useMemo(() => {
    const counts = new Map<string, { theme: string; count: number; area: ProductArea; urgent: number }>();
    filtered.forEach((r) => {
      const curr = counts.get(r.theme) || { theme: r.theme, count: 0, area: r.area, urgent: 0 };
      curr.count += 1;
      if (r.severity === "Critical" || r.severity === "High") curr.urgent += 1;
      counts.set(r.theme, curr);
    });
    return Array.from(counts.values())
      .sort((a, b) => b.urgent - a.urgent || b.count - a.count)
      .slice(0, 5);
  }, [filtered]);

  const resetFilters = () => {
    setAreaFilter("All");
    setSeverityFilter("All");
    setChannelFilter("All");
    setSearch("");
  };

  return (
    <DemoShell
      index="01"
      title="EvalLens AI — Discovery & Feedback Engine"
      subtitle="Cluster synthetic annotation QA flags, client tickets, and Datadog alerts into evidence-linked product opportunities."
      caseStudyHref="/work/evallens-ai"
      disclaimer="Demo uses 16 labelled synthetic records inspired by AI annotation workflows—no confidential company or customer data."
    >
      {/* Tab bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4">
        <div className="flex flex-wrap gap-2">
          {[
            { id: "dashboard", label: "Overview Dashboard", icon: BarChart3 },
            { id: "explorer", label: `Evidence Explorer (${filtered.length})`, icon: ListFilter },
            { id: "metrics", label: "Metric Definitions & Eval", icon: BookOpen },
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

        {(areaFilter !== "All" || severityFilter !== "All" || channelFilter !== "All" || search) && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-medium text-accent-bright hover:text-white"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Filters strip */}
      <div className="surface-card mb-6 grid gap-3 rounded-2xl p-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="relative block">
          <span className="sr-only">Search feedback</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search theme, ID, or quote…"
            className="w-full rounded-xl border border-border-subtle bg-canvas py-2 pl-9 pr-3 text-xs text-ink-primary placeholder:text-ink-muted focus:border-accent focus:outline-none"
          />
        </label>

        <select
          aria-label="Filter by product area"
          value={areaFilter}
          onChange={(e) => setAreaFilter(e.target.value as "All" | ProductArea)}
          className="rounded-xl border border-border-subtle bg-canvas px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
        >
          {AREAS.map((a) => (
            <option key={a} value={a}>
              Area: {a}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by severity"
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value as "All" | Severity)}
          className="rounded-xl border border-border-subtle bg-canvas px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
        >
          {SEVERITIES.map((s) => (
            <option key={s} value={s}>
              Severity: {s}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by channel"
          value={channelFilter}
          onChange={(e) => setChannelFilter(e.target.value as "All" | Channel)}
          className="rounded-xl border border-border-subtle bg-canvas px-3 py-2 text-xs text-ink-primary focus:border-accent focus:outline-none"
        >
          {CHANNELS.map((c) => (
            <option key={c} value={c}>
              Channel: {c}
            </option>
          ))}
        </select>
      </div>

      {/* KPI Strip */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="surface-card rounded-2xl p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            Matching Signals
          </p>
          <p className="mt-2 text-3xl font-semibold text-ink-primary">{kpis.total}</p>
          <p className="mt-1 text-xs text-ink-muted">of {SYNTHETIC_RECORDS.length} synthetic items</p>
        </div>

        <div className="surface-card rounded-2xl p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            Critical &amp; High Share
          </p>
          <p className="mt-2 text-3xl font-semibold text-amber-300">
            {kpis.highRiskPct}%
          </p>
          <p className="mt-1 text-xs text-ink-muted">{kpis.highRisk} urgent items flagged</p>
        </div>

        <div className="surface-card rounded-2xl p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            Avg Model Confidence
          </p>
          <p className="mt-2 text-3xl font-semibold text-accent-bright">
            {kpis.avgConf}%
          </p>
          <p className="mt-1 text-xs text-ink-muted">Simulated classifier score</p>
        </div>

        <div className="surface-card rounded-2xl p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            Negative Sentiment
          </p>
          <p className="mt-2 text-3xl font-semibold text-rose-400">{kpis.negative}</p>
          <p className="mt-1 text-xs text-ink-muted">Candidate discovery opportunities</p>
        </div>
      </div>

      {tab === "dashboard" && (
        <div className="space-y-6">
          {/* Row 1: Stacked Bar + Area Trend */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="surface-card rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-ink-primary">
                Signals by Product Area &amp; Severity
              </h2>
              <p className="mt-0.5 text-xs text-ink-muted">
                Stacked count showing where Critical/High friction concentrates
              </p>
              <div className="mt-5 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={byAreaData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                    <XAxis dataKey="area" tick={{ fill: "#8b9ab5", fontSize: 11 }} />
                    <YAxis allowDecimals={false} tick={{ fill: "#8b9ab5", fontSize: 11 }} />
                    <Tooltip contentStyle={TOOLTIP_STYLE} />
                    <Bar dataKey="Critical" stackId="a" fill="#f87171" radius={[0, 0, 0, 0]} />
                    <Bar dataKey="High" stackId="a" fill="#fbbf24" />
                    <Bar dataKey="Medium" stackId="a" fill="#6e9bff" />
                    <Bar dataKey="Low" stackId="a" fill="#34d399" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-ink-primary">
                Weekly Signal Volume vs. Urgent Issues
              </h2>
              <p className="mt-0.5 text-xs text-ink-muted">
                Tracks whether severe issues shrink after mitigation sprints
              </p>
              <div className="mt-5 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyTrendData}>
                    <defs>
                      <linearGradient id="sigGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6e9bff" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#6e9bff" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                    <XAxis dataKey="week" tick={{ fill: "#8b9ab5", fontSize: 11 }} />
                    <YAxis allowDecimals={false} tick={{ fill: "#8b9ab5", fontSize: 11 }} />
                    <Tooltip contentStyle={TOOLTIP_STYLE} />
                    <Area type="monotone" dataKey="Signals" stroke="#6e9bff" fill="url(#sigGrad)" strokeWidth={2} />
                    <Area type="monotone" dataKey="Urgent" stroke="#f87171" fill="rgba(248,113,113,0.15)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Row 2: Sentiment Donut + Confidence Line + Top Themes */}
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="surface-card rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-ink-primary">
                Sentiment Mix
              </h2>
              <p className="mt-0.5 text-xs text-ink-muted">Share of filtered records</p>
              <div className="mt-4 h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sentimentData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={52}
                      outerRadius={78}
                      paddingAngle={3}
                    >
                      {sentimentData.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={SENTIMENT_COLORS[entry.name as keyof typeof SENTIMENT_COLORS]}
                        />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={TOOLTIP_STYLE} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs text-ink-secondary">
                {sentimentData.map((entry) => (
                  <span key={entry.name} className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor:
                          SENTIMENT_COLORS[entry.name as keyof typeof SENTIMENT_COLORS],
                      }}
                    />
                    {entry.name}: {entry.value}
                  </span>
                ))}
              </div>
            </div>

            <div className="surface-card rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-ink-primary">
                Classifier Confidence Trend
              </h2>
              <p className="mt-0.5 text-xs text-ink-muted">Weekly average (%)</p>
              <div className="mt-4 h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={weeklyTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                    <XAxis dataKey="week" tick={{ fill: "#8b9ab5", fontSize: 11 }} />
                    <YAxis domain={[70, 100]} tick={{ fill: "#8b9ab5", fontSize: 11 }} />
                    <Tooltip contentStyle={TOOLTIP_STYLE} />
                    <Line
                      type="monotone"
                      dataKey="Confidence"
                      stroke="#34d399"
                      strokeWidth={2.5}
                      dot={{ r: 4, fill: "#34d399" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-6">
              <h2 className="text-sm font-semibold text-ink-primary">
                Top Opportunity Themes
              </h2>
              <p className="mt-0.5 text-xs text-ink-muted">Ranked by urgent count</p>
              <ul className="mt-4 space-y-2.5">
                {topThemes.map((t) => (
                  <li
                    key={t.theme}
                    className="flex items-center justify-between rounded-xl border border-border-subtle bg-canvas/60 px-3.5 py-2.5"
                  >
                    <div className="min-w-0 pr-2">
                      <p className="truncate text-xs font-medium text-ink-primary">
                        {t.theme}
                      </p>
                      <p className="truncate text-[10px] text-ink-muted">{t.area}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="font-mono text-xs font-semibold text-accent-bright">
                        {t.count}
                      </span>
                      <p className="text-[10px] text-amber-300">{t.urgent} urgent</p>
                    </div>
                  </li>
                ))}
                {topThemes.length === 0 && (
                  <li className="text-xs text-ink-muted">No themes match filters.</li>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}

      {tab === "explorer" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="surface-card overflow-hidden rounded-2xl lg:col-span-2">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border-subtle bg-canvas/70 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  <tr>
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Theme</th>
                    <th className="px-4 py-3">Area</th>
                    <th className="px-4 py-3">Severity</th>
                    <th className="px-4 py-3">Conf.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {filtered.map((rec) => {
                    const isActive = selected?.id === rec.id;
                    return (
                      <tr
                        key={rec.id}
                        onClick={() => setSelected(rec)}
                        className={`cursor-pointer transition-colors ${
                          isActive ? "bg-accent-soft" : "hover:bg-surface-hover"
                        }`}
                      >
                        <td className="px-4 py-3 font-mono text-accent-bright">{rec.id}</td>
                        <td className="px-4 py-3 font-medium text-ink-primary">
                          {rec.theme}
                          <p className="mt-0.5 max-w-xs truncate font-normal text-ink-muted">
                            {rec.summary}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-ink-secondary">{rec.area}</td>
                        <td className="px-4 py-3">
                          <span
                            className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle px-2 py-0.5 text-[10px] font-medium"
                            style={{ color: SEVERITY_COLORS[rec.severity] }}
                          >
                            {rec.severity}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-ink-secondary">
                          {Math.round(rec.confidence * 100)}%
                        </td>
                      </tr>
                    );
                  })}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center text-ink-muted">
                        No records match your current filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Drill-down evidence card */}
          <aside className="surface-card h-fit rounded-2xl p-6">
            {selected ? (
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs text-accent-bright">
                    {selected.id} · {selected.week}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close detail panel"
                    className="rounded-lg p-1 text-ink-muted hover:bg-surface-hover hover:text-ink-primary"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <h3 className="text-base font-semibold text-ink-primary">
                  {selected.theme}
                </h3>
                <p className="mt-1 text-xs text-ink-muted">
                  {selected.area} · {selected.channel}
                </p>

                <div className="mt-4 rounded-xl border border-border-subtle bg-canvas/70 p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    Source Evidence Quote
                  </p>
                  <p className="mt-1.5 text-xs italic leading-relaxed text-ink-secondary">
                    &ldquo;{selected.evidenceQuote}&rdquo;
                  </p>
                </div>

                <div className="mt-4 rounded-xl border border-accent/25 bg-accent-soft/60 p-3.5">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent-bright">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Recommended Product Bet
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-primary">
                    {selected.recommendedAction}
                  </p>
                </div>
              </div>
            ) : (
              <div className="py-8 text-center">
                <AlertTriangle className="mx-auto h-6 w-6 text-accent/70" />
                <p className="mt-3 text-sm font-medium text-ink-primary">
                  Select a record
                </p>
                <p className="mt-1 text-xs text-ink-muted">
                  Click any row to inspect the source quote, classifier confidence, and recommended product action.
                </p>
              </div>
            )}
          </aside>
        </div>
      )}

      {tab === "metrics" && (
        <div className="grid gap-5 md:grid-cols-2">
          {[
            {
              title: "Critical & High Share",
              formula: "(Critical + High count) ÷ Total matching signals",
              why: "Highlights whether systemic operational pain is dominating incoming feedback rather than cosmetic requests.",
            },
            {
              title: "Avg Model Confidence",
              formula: "Mean of classifier confidence scores (0–100%)",
              why: "Guardrail metric: dips below 85% trigger human review of taxonomy labels or prompt updates.",
            },
            {
              title: "Evidence Grounding Rule",
              formula: "Every opportunity must link to ≥ 1 source record ID",
              why: "Prevents ungrounded LLM hallucinations from entering roadmap discussions.",
            },
            {
              title: "Synthetic Data Caveat",
              formula: "16 illustrative records across 4 weeks",
              why: "Sample size is designed for interactive demo review only—do not extrapolate production rates.",
            },
          ].map((m) => (
            <div key={m.title} className="surface-card rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-ink-primary">{m.title}</h3>
              <p className="mt-2 rounded-lg bg-canvas px-3 py-2 font-mono text-[11px] text-accent-bright">
                {m.formula}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-ink-secondary">{m.why}</p>
            </div>
          ))}
        </div>
      )}
    </DemoShell>
  );
}
