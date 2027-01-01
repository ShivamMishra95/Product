"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Play,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { DemoShell } from "@/components/DemoShell";

type RunStatus = "Executed" | "Pending Review" | "Failed" | "Rejected";

interface Scenario {
  id: string;
  label: string;
  channel: string;
  payload: string;
  category: string;
  risk: "High" | "Medium" | "Low";
  confidence: number;
  downstreamAction: string;
}

interface WorkflowRun {
  runId: string;
  idempotencyKey: string;
  scenarioLabel: string;
  category: string;
  risk: "High" | "Medium" | "Low";
  confidence: number;
  status: RunStatus;
  totalLatencyMs: number;
  steps: {
    name: string;
    state: "ok" | "waiting" | "failed" | "skipped";
    latencyMs: number;
    note: string;
  }[];
  createdAt: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: "payout",
    label: "Duplicate Payout Alert",
    channel: "Reconciliation Job",
    payload: "Task #4821 flagged with 2 payout intents after QA rejection rework cycle.",
    category: "Billing Integrity",
    risk: "High",
    confidence: 96,
    downstreamAction: "Pause duplicate payout & route task to REWORK_PENDING lock",
  },
  {
    id: "latency",
    label: "Submit API p95 Spike",
    channel: "Datadog Webhook",
    payload: "POST /v2/annotations/submit crossed 18s p95 on >8MB inline payload batch.",
    category: "API Performance",
    risk: "High",
    confidence: 93,
    downstreamAction: "Page on-call engineer & attach payload-size trace summary",
  },
  {
    id: "healthcare",
    label: "Healthcare TIFF Render Error",
    channel: "Client Escalation",
    payload: "12 of 40 heavy-metadata scans failed thumbnail rendering in legacy view.",
    category: "Viewer Compatibility",
    risk: "Medium",
    confidence: 89,
    downstreamAction: "Create Jira P1 & route affected batch to isolated web viewer",
  },
  {
    id: "enhancement",
    label: "Hotkey Feature Request",
    channel: "Annotator Feedback",
    payload: "Power users requested keyboard zoom and next-slice shortcuts.",
    category: "UX Enhancement",
    risk: "Low",
    confidence: 84,
    downstreamAction: "Add candidate item to backlog triage scorecard",
  },
];

const INITIAL_RUNS: WorkflowRun[] = [
  {
    runId: "RUN-204",
    idempotencyKey: "idem-4821-rev1",
    scenarioLabel: "Duplicate Payout Alert",
    category: "Billing Integrity",
    risk: "High",
    confidence: 96,
    status: "Executed",
    totalLatencyMs: 640,
    createdAt: "10:12",
    steps: [
      { name: "Intake", state: "ok", latencyMs: 62, note: "Validated JSON schema" },
      { name: "AI Triage", state: "ok", latencyMs: 398, note: "96% conf · Billing Integrity" },
      { name: "Human Gate", state: "ok", latencyMs: 120, note: "Approved by Ops Lead" },
      { name: "Action", state: "ok", latencyMs: 60, note: "Duplicate payout blocked" },
    ],
  },
  {
    runId: "RUN-203",
    idempotencyKey: "idem-api-902",
    scenarioLabel: "Submit API p95 Spike",
    category: "API Performance",
    risk: "High",
    confidence: 93,
    status: "Failed",
    totalLatencyMs: 1410,
    createdAt: "09:48",
    steps: [
      { name: "Intake", state: "ok", latencyMs: 55, note: "Datadog alert received" },
      { name: "AI Triage", state: "ok", latencyMs: 415, note: "93% conf · API Performance" },
      { name: "Human Gate", state: "ok", latencyMs: 90, note: "Auto-queued for escalation" },
      { name: "Action", state: "failed", latencyMs: 850, note: "Simulated 504 on Jira webhook" },
    ],
  },
  {
    runId: "RUN-202",
    idempotencyKey: "idem-ux-311",
    scenarioLabel: "Hotkey Feature Request",
    category: "UX Enhancement",
    risk: "Low",
    confidence: 84,
    status: "Executed",
    totalLatencyMs: 512,
    createdAt: "09:20",
    steps: [
      { name: "Intake", state: "ok", latencyMs: 48, note: "Feedback note ingested" },
      { name: "AI Triage", state: "ok", latencyMs: 374, note: "84% conf · Low risk" },
      { name: "Human Gate", state: "ok", latencyMs: 40, note: "Auto-passed (low risk)" },
      { name: "Action", state: "ok", latencyMs: 50, note: "Added to LaunchDesk backlog" },
    ],
  },
];

export function FlowPilotDemo() {
  const [selectedId, setSelectedId] = useState(SCENARIOS[0].id);
  const [injectFailure, setInjectFailure] = useState(false);
  const [requireHumanGate, setRequireHumanGate] = useState(true);
  const [runs, setRuns] = useState<WorkflowRun[]>(INITIAL_RUNS);
  const [activeRunId, setActiveRunId] = useState<string>(INITIAL_RUNS[0].runId);

  const selectedScenario = SCENARIOS.find((s) => s.id === selectedId) || SCENARIOS[0];
  const activeRun = runs.find((r) => r.runId === activeRunId) || runs[0];

  const handleRun = () => {
    const nextNum = 205 + runs.length - INITIAL_RUNS.length;
    const runId = `RUN-${nextNum}`;
    const needsGate = requireHumanGate && selectedScenario.risk !== "Low";
    const key = `idem-${selectedScenario.id}-${nextNum}`;
    const now = new Date();
    const createdAt = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`;

    const steps: WorkflowRun["steps"] = [
      { name: "Intake", state: "ok", latencyMs: 58, note: `Schema valid (${selectedScenario.channel})` },
      {
        name: "AI Triage",
        state: "ok",
        latencyMs: 382,
        note: `${selectedScenario.confidence}% conf · ${selectedScenario.category}`,
      },
      needsGate
        ? {
            name: "Human Gate",
            state: "waiting",
            latencyMs: 0,
            note: `Paused — ${selectedScenario.risk} risk action awaits approval`,
          }
        : {
            name: "Human Gate",
            state: "ok",
            latencyMs: 22,
            note: "Bypassed (low risk or gate disabled)",
          },
      needsGate
        ? { name: "Action", state: "skipped", latencyMs: 0, note: "Waiting for reviewer sign-off" }
        : injectFailure
        ? {
            name: "Action",
            state: "failed",
            latencyMs: 810,
            note: "Simulated 504 timeout — safe retry available",
          }
        : {
            name: "Action",
            state: "ok",
            latencyMs: 74,
            note: selectedScenario.downstreamAction,
          },
    ];

    const status: RunStatus = needsGate
      ? "Pending Review"
      : injectFailure
      ? "Failed"
      : "Executed";

    const newRun: WorkflowRun = {
      runId,
      idempotencyKey: key,
      scenarioLabel: selectedScenario.label,
      category: selectedScenario.category,
      risk: selectedScenario.risk,
      confidence: selectedScenario.confidence,
      status,
      totalLatencyMs: steps.reduce((acc, s) => acc + s.latencyMs, 0),
      createdAt,
      steps,
    };

    setRuns((prev) => [newRun, ...prev]);
    setActiveRunId(runId);
  };

  const handleApproveRun = (runId: string) => {
    setRuns((prev) =>
      prev.map((r) => {
        if (r.runId !== runId) return r;
        const willFail = injectFailure;
        const updatedSteps: WorkflowRun["steps"] = r.steps.map((s) => {
          if (s.name === "Human Gate") {
            return { ...s, state: "ok", latencyMs: 110, note: "Approved by human reviewer" };
          }
          if (s.name === "Action") {
            return willFail
              ? { ...s, state: "failed", latencyMs: 790, note: "Simulated 504 webhook error" }
              : { ...s, state: "ok", latencyMs: 68, note: "Executed safely (idempotent)" };
          }
          return s;
        });
        return {
          ...r,
          status: willFail ? "Failed" : "Executed",
          totalLatencyMs: updatedSteps.reduce((a, b) => a + b.latencyMs, 0),
          steps: updatedSteps,
        };
      })
    );
  };

  const handleRejectRun = (runId: string) => {
    setRuns((prev) =>
      prev.map((r) => {
        if (r.runId !== runId) return r;
        const updatedSteps: WorkflowRun["steps"] = r.steps.map((s) => {
          if (s.name === "Human Gate") {
            return { ...s, state: "failed", latencyMs: 45, note: "Held / rejected by reviewer" };
          }
          if (s.name === "Action") {
            return { ...s, state: "skipped", latencyMs: 0, note: "Cancelled — no side effects" };
          }
          return s;
        });
        return { ...r, status: "Rejected", steps: updatedSteps };
      })
    );
  };

  const handleRetryRun = (runId: string) => {
    setRuns((prev) =>
      prev.map((r) => {
        if (r.runId !== runId) return r;
        const updatedSteps: WorkflowRun["steps"] = r.steps.map((s) =>
          s.name === "Action"
            ? {
                ...s,
                state: "ok",
                latencyMs: 72,
                note: `Retry succeeded using ${r.idempotencyKey} (zero duplicate actions)`,
              }
            : s
        );
        return {
          ...r,
          status: "Executed",
          totalLatencyMs: updatedSteps.reduce((a, b) => a + b.latencyMs, 0),
          steps: updatedSteps,
        };
      })
    );
  };

  const outcomeChart = useMemo(() => {
    const counts: Record<RunStatus, number> = {
      Executed: 0,
      "Pending Review": 0,
      Failed: 0,
      Rejected: 0,
    };
    runs.forEach((r) => {
      counts[r.status] += 1;
    });
    return (Object.keys(counts) as RunStatus[]).map((status) => ({
      status,
      Count: counts[status],
    }));
  }, [runs]);

  const statusBadge = (status: RunStatus) => {
    if (status === "Executed")
      return "border-emerald-400/30 bg-emerald-400/10 text-emerald-300";
    if (status === "Pending Review")
      return "border-amber-400/30 bg-amber-400/10 text-amber-200";
    if (status === "Failed")
      return "border-rose-400/30 bg-rose-400/10 text-rose-300";
    return "border-slate-400/25 bg-slate-400/10 text-ink-muted";
  };

  return (
    <DemoShell
      index="03"
      title="FlowPilot AI — Workflow & Quality Gate Workspace"
      subtitle="Run synthetic operational triggers through AI triage, mandatory human approval, failure injection, and idempotent retry."
      caseStudyHref="/work/flowpilot-ai"
      disclaimer="Simulates state transitions locally in browser memory—zero live webhooks, payments, or external mutations."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Control Panel */}
        <div className="surface-card rounded-2xl p-6 lg:col-span-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
            Configure &amp; Trigger Run
          </p>

          <label className="mt-4 block text-xs font-medium text-ink-secondary">
            Sample Operational Event
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="mt-2 w-full rounded-xl border border-border-subtle bg-canvas px-3 py-2.5 text-xs text-ink-primary focus:border-accent focus:outline-none"
            >
              {SCENARIOS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label} ({s.risk} risk)
                </option>
              ))}
            </select>
          </label>

          <div className="mt-4 rounded-xl border border-border-subtle bg-canvas/70 p-3.5 text-xs">
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              Payload · {selectedScenario.channel}
            </p>
            <p className="mt-1.5 leading-relaxed text-ink-secondary">
              {selectedScenario.payload}
            </p>
          </div>

          <div className="mt-4 space-y-2.5 text-xs">
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-border-subtle bg-canvas/60 px-3.5 py-2.5">
              <span className="inline-flex items-center gap-2 text-ink-secondary">
                <ShieldCheck className="h-3.5 w-3.5 text-accent" />
                Mandatory Human Gate (Med/High)
              </span>
              <input
                type="checkbox"
                checked={requireHumanGate}
                onChange={(e) => setRequireHumanGate(e.target.checked)}
                className="accent-[#6e9bff]"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-border-subtle bg-canvas/60 px-3.5 py-2.5">
              <span className="inline-flex items-center gap-2 text-ink-secondary">
                <AlertTriangle className="h-3.5 w-3.5 text-amber-300" />
                Inject Downstream 504 Failure
              </span>
              <input
                type="checkbox"
                checked={injectFailure}
                onChange={(e) => setInjectFailure(e.target.checked)}
                className="accent-[#fbbf24]"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={handleRun}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-[#061021] transition-colors hover:bg-accent-bright"
          >
            <Play className="h-3.5 w-3.5" />
            Run Workflow
          </button>

          {/* Outcome Chart */}
          <div className="mt-7 border-t border-border-subtle pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Run Outcomes
            </p>
            <div className="mt-3 h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={outcomeChart}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                  <XAxis dataKey="status" tick={{ fill: "#8b9ab5", fontSize: 10 }} />
                  <YAxis allowDecimals={false} tick={{ fill: "#8b9ab5", fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0d1424",
                      border: "1px solid rgba(110, 155, 255, 0.35)",
                      borderRadius: "10px",
                      color: "#f1f5ff",
                      fontSize: "12px",
                    }}
                  />
                  <Bar dataKey="Count" fill="#6e9bff" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Trace & History */}
        <div className="space-y-6 lg:col-span-8">
          {/* Active Run Trace */}
          <div className="surface-card rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-accent">{activeRun.runId}</span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${statusBadge(
                      activeRun.status
                    )}`}
                  >
                    {activeRun.status}
                  </span>
                </div>
                <h2 className="mt-1.5 text-lg font-semibold text-ink-primary">
                  {activeRun.scenarioLabel}
                </h2>
                <p className="mt-0.5 font-mono text-[10px] text-ink-muted">
                  Idempotency Key: {activeRun.idempotencyKey} · Total Latency: {activeRun.totalLatencyMs}ms
                </p>
              </div>

              {activeRun.status === "Pending Review" && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleApproveRun(activeRun.runId)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400/15 px-3.5 py-2 text-xs font-medium text-emerald-300 border border-emerald-400/35 hover:bg-emerald-400/25"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Approve &amp; Execute
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRejectRun(activeRun.runId)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-400/10 px-3.5 py-2 text-xs font-medium text-rose-300 border border-rose-400/30 hover:bg-rose-400/20"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    Hold
                  </button>
                </div>
              )}

              {activeRun.status === "Failed" && (
                <button
                  type="button"
                  onClick={() => handleRetryRun(activeRun.runId)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 text-xs font-semibold text-[#061021] hover:bg-accent-bright"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Safe Retry (Idempotent)
                </button>
              )}
            </div>

            {/* Pipeline Nodes */}
            <div className="mt-6 grid gap-3 sm:grid-cols-4">
              {activeRun.steps.map((step, i) => {
                const borderColor =
                  step.state === "ok"
                    ? "border-emerald-400/35 bg-emerald-400/5"
                    : step.state === "waiting"
                    ? "border-amber-400/40 bg-amber-400/10"
                    : step.state === "failed"
                    ? "border-rose-400/40 bg-rose-400/10"
                    : "border-border-subtle bg-canvas/50";
                return (
                  <div
                    key={step.name}
                    className={`relative rounded-xl border p-3.5 ${borderColor}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        0{i + 1} · {step.name}
                      </span>
                      <span className="font-mono text-[10px] text-ink-muted">
                        {step.latencyMs > 0 ? `${step.latencyMs}ms` : "—"}
                      </span>
                    </div>
                    <p className="mt-2 text-[11px] leading-snug text-ink-secondary">
                      {step.note}
                    </p>
                    {i < activeRun.steps.length - 1 && (
                      <ArrowRight className="absolute -right-2.5 top-1/2 hidden h-3.5 w-3.5 -translate-y-1/2 text-ink-muted/60 sm:block" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Run History Table */}
          <div className="surface-card overflow-hidden rounded-2xl">
            <div className="border-b border-border-subtle px-5 py-3.5">
              <h3 className="text-sm font-semibold text-ink-primary">Execution History</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border-subtle bg-canvas/70 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  <tr>
                    <th className="px-4 py-3">Run</th>
                    <th className="px-4 py-3">Event</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Latency</th>
                    <th className="px-4 py-3">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {runs.map((r) => (
                    <tr
                      key={r.runId}
                      onClick={() => setActiveRunId(r.runId)}
                      className={`cursor-pointer transition-colors ${
                        r.runId === activeRunId ? "bg-accent-soft" : "hover:bg-surface-hover"
                      }`}
                    >
                      <td className="px-4 py-3 font-mono text-accent-bright">{r.runId}</td>
                      <td className="px-4 py-3 font-medium text-ink-primary">
                        {r.scenarioLabel}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusBadge(
                            r.status
                          )}`}
                        >
                          {r.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-ink-muted">
                        {r.totalLatencyMs}ms
                      </td>
                      <td className="px-4 py-3 font-mono text-ink-muted">{r.createdAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </DemoShell>
  );
}
