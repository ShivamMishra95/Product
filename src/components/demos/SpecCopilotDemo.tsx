"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertCircle,
  BarChart2,
  Check,
  Copy,
  Download,
  FileCode2,
  Sparkles,
  X,
} from "lucide-react";
import { DemoShell } from "@/components/DemoShell";

type ReviewStatus = "Pending" | "Approved" | "Rejected";

interface StoryDraft {
  id: string;
  theme: string;
  priority: "P0" | "P1" | "P2";
  confidence: number;
  userStory: string;
  acceptanceCriteria: string[];
  missingEvidence: string;
  sourceSnippet: string;
  status: ReviewStatus;
}

const SAMPLE_INPUTS = {
  rework: {
    label: "Annotation Rework & Payouts",
    text: `QA rejected task #4821 for missing bounding-box label, and it went straight back into the open pool where a second annotator claimed it and triggered a duplicate payout.
Rejection emails don't list which rubric item failed, so annotators guess what to fix.
Finance had to manually reconcile 4 payout mismatches last week.`,
  },
  latency: {
    label: "Submit API Latency",
    text: `Annotation submit API spiked from 4s to 18s whenever image payloads exceeded 8MB.
Annotators double-click Submit because the spinner has no lock, creating duplicate draft entries.
On 504 gateway timeouts, users cannot tell whether their labels were saved locally.`,
  },
  healthcare: {
    label: "Healthcare Metadata Viewer",
    text: `Healthcare client uploaded heavy-metadata TIFF/DICOM files that freeze the standard in-page annotation screen.
3 reviewers lost unsaved labels during batch UAT when browser tabs crashed.
Need an isolated viewing path before Friday's sign-off.`,
  },
};

function buildDraftStories(rawText: string): StoryDraft[] {
  const lower = rawText.toLowerCase();
  const lines = rawText
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);
  const firstQuote = lines[0] || "Feedback note provided by reviewer.";
  const secondQuote = lines[1] || firstQuote;
  const thirdQuote = lines[2] || secondQuote;

  if (lower.includes("payout") || lower.includes("rework")) {
    return [
      {
        id: "SPEC-01",
        theme: "Rework Queue State Isolation",
        priority: "P0",
        confidence: 94,
        userStory:
          "As a platform admin, I want rejected tasks routed strictly to a dedicated rework state so they never re-enter the open billable pool.",
        acceptanceCriteria: [
          "Rejected tasks transition to REWORK_PENDING and cannot be claimed by unrelated annotators.",
          "Payout engine enforces an idempotency key per (task_id, billing_cycle).",
          "Audit log records rejection actor, timestamp, and state transition.",
        ],
        missingEvidence: "Exact monthly duplicate-payout frequency & affected project IDs.",
        sourceSnippet: firstQuote,
        status: "Pending",
      },
      {
        id: "SPEC-02",
        theme: "Structured Rejection Reason Codes",
        priority: "P1",
        confidence: 88,
        userStory:
          "As an annotator, I want mandatory rubric reason codes on rejected tasks so I can fix defects accurately on the first rework pass.",
        acceptanceCriteria: [
          "QA cannot submit Reject without selecting ≥1 checklist failure reason.",
          "Annotator UI displays failed rubric items pinned above the task canvas.",
        ],
        missingEvidence: "Baseline rework bounce rate before structured reasons.",
        sourceSnippet: secondQuote,
        status: "Pending",
      },
      {
        id: "SPEC-03",
        theme: "Finance Reconciliation Flag",
        priority: "P2",
        confidence: 79,
        userStory:
          "As a finance analyst, I want automated alerts on anomalous task payout deltas before settlement runs.",
        acceptanceCriteria: [
          "Daily reconciliation job flags any task_id mapped to >1 payout record.",
          "Flagged items pause payout export pending manual sign-off.",
        ],
        missingEvidence: "ERP export cadence and reviewer SLA ownership.",
        sourceSnippet: thirdQuote,
        status: "Pending",
      },
    ];
  }

  if (lower.includes("api") || lower.includes("latency") || lower.includes("504")) {
    return [
      {
        id: "SPEC-01",
        theme: "Blob Storage Payload Offload",
        priority: "P0",
        confidence: 95,
        userStory:
          "As an annotator, I want heavy attachments uploaded to object storage and referenced by URL so submit calls stay under 5 seconds.",
        acceptanceCriteria: [
          "POST /submit accepts signed blob URLs instead of inline >2MB base64 payloads.",
          "p95 submit latency remains <5s under synthetic 50-item batch load.",
        ],
        missingEvidence: "Maximum allowed attachment size per client contract.",
        sourceSnippet: firstQuote,
        status: "Pending",
      },
      {
        id: "SPEC-02",
        theme: "Idempotent Submit Lock",
        priority: "P1",
        confidence: 90,
        userStory:
          "As an annotator, I want submit buttons locked with a request UUID so accidental double-clicks never create duplicate drafts.",
        acceptanceCriteria: [
          "Submit button disables immediately after first click until response or timeout.",
          "Backend deduplicates repeated requests sharing the same client UUID.",
        ],
        missingEvidence: "Current duplicate draft volume per week.",
        sourceSnippet: secondQuote,
        status: "Pending",
      },
      {
        id: "SPEC-03",
        theme: "Timeout Recovery & Autosave",
        priority: "P1",
        confidence: 84,
        userStory:
          "As an annotator, I want local autosave and a clear retry banner on 504 errors so I never lose completed work.",
        acceptanceCriteria: [
          "Draft labels persist in local storage every 10s until server 200 OK.",
          "Error banner clearly confirms 'Draft saved locally — safe to retry.'",
        ],
        missingEvidence: "Browser storage quota constraints on shared workstations.",
        sourceSnippet: thirdQuote,
        status: "Pending",
      },
    ];
  }

  return [
    {
      id: "SPEC-01",
      theme: "Isolated Heavy-Asset Web View",
      priority: "P0",
      confidence: 92,
      userStory:
        "As a healthcare reviewer, I want heavy-metadata imagery opened in a dedicated lightweight viewer so main annotation tabs stay responsive.",
      acceptanceCriteria: [
        "Files exceeding metadata threshold route automatically to /viewer/heavy.",
        "Zero browser tab crashes across 40-file synthetic UAT stress test.",
      ],
      missingEvidence: "Exact metadata size threshold & supported image formats.",
      sourceSnippet: firstQuote,
      status: "Pending",
    },
    {
      id: "SPEC-02",
      theme: "Progressive Label Autosave",
      priority: "P1",
      confidence: 86,
      userStory:
        "As a reviewer, I want incremental label checkpoints so unexpected tab crashes never wipe in-progress annotations.",
      acceptanceCriteria: [
        "Every completed label persists locally before moving to next slice.",
        "Restore prompt appears immediately upon reopening interrupted session.",
      ],
      missingEvidence: "Expected max session duration per medical scan.",
      sourceSnippet: secondQuote,
      status: "Pending",
    },
  ];
}

const EVAL_COMPARISON = [
  { metric: "Accuracy", v1Baseline: 72, v2SchemaHITL: 92 },
  { metric: "Groundedness", v1Baseline: 64, v2SchemaHITL: 95 },
  { metric: "Completeness", v1Baseline: 78, v2SchemaHITL: 89 },
  { metric: "Edge Cases", v1Baseline: 58, v2SchemaHITL: 86 },
];

export function SpecCopilotDemo() {
  const [activeSample, setActiveSample] = useState<keyof typeof SAMPLE_INPUTS>("rework");
  const [inputText, setInputText] = useState(SAMPLE_INPUTS.rework.text);
  const [stories, setStories] = useState<StoryDraft[]>(() =>
    buildDraftStories(SAMPLE_INPUTS.rework.text)
  );
  const [tab, setTab] = useState<"studio" | "eval">("studio");
  const [copied, setCopied] = useState(false);

  const approvedStories = useMemo(
    () => stories.filter((s) => s.status === "Approved"),
    [stories]
  );

  const handleLoadSample = (key: keyof typeof SAMPLE_INPUTS) => {
    setActiveSample(key);
    setInputText(SAMPLE_INPUTS[key].text);
    setStories(buildDraftStories(SAMPLE_INPUTS[key].text));
  };

  const handleExtract = () => {
    setStories(buildDraftStories(inputText));
  };

  const setStoryStatus = (id: string, status: ReviewStatus) => {
    setStories((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
  };

  const approveAll = () => {
    setStories((prev) => prev.map((s) => ({ ...s, status: "Approved" })));
  };

  const buildMarkdownExport = () => {
    return [
      "# Approved Product Spec Export (SpecCopilot)",
      "",
      `Generated from ${approvedStories.length} human-approved user stor${
        approvedStories.length === 1 ? "y" : "ies"
      }.`,
      "",
      ...approvedStories.flatMap((s) => [
        `## ${s.id}: ${s.theme} (${s.priority})`,
        `- **Confidence:** ${s.confidence}%`,
        `- **User Story:** ${s.userStory}`,
        `- **Acceptance Criteria:**`,
        ...s.acceptanceCriteria.map((ac) => `  - [ ] ${ac}`),
        `- **Missing Evidence to Validate:** ${s.missingEvidence}`,
        `- **Source Quote:** > "${s.sourceSnippet}"`,
        "",
      ]),
    ].join("\n");
  };

  const handleCopyMarkdown = async () => {
    if (approvedStories.length === 0) return;
    await navigator.clipboard.writeText(buildMarkdownExport());
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadCsv = () => {
    if (approvedStories.length === 0) return;
    const header = ["ID", "Priority", "Theme", "User Story", "Confidence", "Missing Evidence"];
    const rows = approvedStories.map((s) =>
      [s.id, s.priority, s.theme, s.userStory, `${s.confidence}%`, s.missingEvidence]
        .map((cell) => `"${cell.replaceAll('"', '""')}"`)
        .join(",")
    );
    const blob = new Blob([[header.join(","), ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "speccopilot-approved-stories.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <DemoShell
      index="02"
      title="SpecCopilot — AI Feedback-to-PRD & Eval Studio"
      subtitle="Convert raw feedback notes into source-linked user stories with confidence flags, human approval gates, and Markdown/CSV export."
      caseStudyHref="/work/speccopilot-assistant"
      disclaimer="Uses a deterministic client-side structured extractor (no exposed API keys). Exports stay locked until a human approves stories."
    >
      {/* Tabs */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab("studio")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-colors ${
              tab === "studio"
                ? "bg-accent text-[#061021]"
                : "border border-border-subtle bg-surface text-ink-secondary hover:border-accent/40 hover:text-ink-primary"
            }`}
          >
            <FileCode2 className="h-3.5 w-3.5" />
            Spec Extraction Studio
          </button>
          <button
            type="button"
            onClick={() => setTab("eval")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-colors ${
              tab === "eval"
                ? "bg-accent text-[#061021]"
                : "border border-border-subtle bg-surface text-ink-secondary hover:border-accent/40 hover:text-ink-primary"
            }`}
          >
            <BarChart2 className="h-3.5 w-3.5" />
            Eval Rubric &amp; Prompt Diff
          </button>
        </div>

        {tab === "studio" && (
          <div className="flex items-center gap-2 text-xs">
            <span className="rounded-full border border-border-subtle bg-surface px-3 py-1 font-mono text-[11px] text-ink-secondary">
              Approved: <strong className="text-emerald-300">{approvedStories.length}</strong> /{" "}
              {stories.length}
            </span>
          </div>
        )}
      </div>

      {tab === "studio" ? (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Input pane */}
          <div className="surface-card rounded-2xl p-6 lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
              Step 1 · Feedback Input
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {(Object.keys(SAMPLE_INPUTS) as (keyof typeof SAMPLE_INPUTS)[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleLoadSample(key)}
                  className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                    activeSample === key
                      ? "border-accent/50 bg-accent-soft text-accent-bright"
                      : "border-border-subtle bg-canvas text-ink-muted hover:text-ink-primary"
                  }`}
                >
                  {SAMPLE_INPUTS[key].label}
                </button>
              ))}
            </div>

            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={8}
              aria-label="Customer or QA feedback notes"
              className="mt-4 w-full rounded-xl border border-border-subtle bg-canvas p-3.5 text-xs leading-relaxed text-ink-primary placeholder:text-ink-muted focus:border-accent focus:outline-none"
            />

            <button
              type="button"
              onClick={handleExtract}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-[#061021] transition-colors hover:bg-accent-bright"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Run Structured Extraction
            </button>

            {/* Gated Export block */}
            <div className="mt-6 border-t border-border-subtle pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Step 3 · Human-Gated Export
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                {approvedStories.length === 0
                  ? "Approve at least 1 story on the right to unlock export."
                  : `${approvedStories.length} approved stor${
                      approvedStories.length === 1 ? "y" : "ies"
                    } ready for Jira or PRD export.`}
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  disabled={approvedStories.length === 0}
                  onClick={handleCopyMarkdown}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-canvas px-3 py-2 text-xs font-medium text-ink-primary transition-colors hover:border-accent/45 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied MD" : "Copy Markdown"}
                </button>
                <button
                  type="button"
                  disabled={approvedStories.length === 0}
                  onClick={handleDownloadCsv}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border-subtle bg-canvas px-3 py-2 text-xs font-medium text-ink-primary transition-colors hover:border-accent/45 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export CSV
                </button>
              </div>
            </div>
          </div>

          {/* Review pane */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                Step 2 · Human-in-the-Loop Review Gate
              </p>
              <button
                type="button"
                onClick={approveAll}
                className="text-xs font-medium text-accent-bright hover:text-white"
              >
                Approve all
              </button>
            </div>

            {stories.map((story) => {
              const badgeClass =
                story.status === "Approved"
                  ? "border-emerald-400/35 bg-emerald-400/10 text-emerald-300"
                  : story.status === "Rejected"
                  ? "border-rose-400/35 bg-rose-400/10 text-rose-300"
                  : "border-amber-400/30 bg-amber-400/10 text-amber-200";

              return (
                <article key={story.id} className="surface-card rounded-2xl p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-accent">{story.id}</span>
                        <span className="rounded-md bg-canvas px-2 py-0.5 font-mono text-[10px] text-ink-primary">
                          {story.priority}
                        </span>
                        <span className="font-mono text-[10px] text-ink-muted">
                          {story.confidence}% conf.
                        </span>
                        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${badgeClass}`}>
                          {story.status}
                        </span>
                      </div>
                      <h3 className="mt-2 text-sm font-semibold text-ink-primary">
                        {story.theme}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setStoryStatus(story.id, "Approved")}
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300 hover:bg-emerald-400/20"
                      >
                        <Check className="h-3 w-3" />
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => setStoryStatus(story.id, "Rejected")}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-400/30 bg-rose-400/10 px-2.5 py-1 text-[11px] font-medium text-rose-300 hover:bg-rose-400/20"
                      >
                        <X className="h-3 w-3" />
                        Reject
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-ink-secondary">
                    {story.userStory}
                  </p>

                  <ul className="mt-3 space-y-1">
                    {story.acceptanceCriteria.map((ac) => (
                      <li key={ac} className="flex items-start gap-2 text-[11px] text-ink-muted">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{ac}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
                    <div className="rounded-lg border border-border-subtle bg-canvas/60 p-2.5 text-[11px] text-ink-muted">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-accent-bright">
                        Source Evidence
                      </span>
                      <p className="mt-1 italic line-clamp-2">&ldquo;{story.sourceSnippet}&rdquo;</p>
                    </div>
                    <div className="rounded-lg border border-amber-400/20 bg-amber-400/5 p-2.5 text-[11px] text-amber-100/85">
                      <span className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-amber-300">
                        <AlertCircle className="h-3 w-3" />
                        Missing Info
                      </span>
                      <p className="mt-1">{story.missingEvidence}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="surface-card rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-ink-primary">
              Illustrative Eval Comparison: Prompt v1 vs. v2
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              Synthetic benchmark scores illustrating impact of JSON schema + grounding checks
            </p>
            <div className="mt-5 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={EVAL_COMPARISON}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
                  <XAxis dataKey="metric" tick={{ fill: "#8b9ab5", fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "#8b9ab5", fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0d1424",
                      border: "1px solid rgba(110, 155, 255, 0.35)",
                      borderRadius: "10px",
                      color: "#f1f5ff",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Bar dataKey="v1Baseline" name="v1 Baseline (Free-form)" fill="#64748b" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="v2SchemaHITL" name="v2 Grounded + Schema" fill="#6e9bff" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-4">
            <div className="surface-card rounded-2xl p-6">
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                Prompt v1 · Baseline
              </span>
              <pre className="mt-2 overflow-x-auto rounded-xl bg-canvas p-3.5 font-mono text-[11px] leading-relaxed text-ink-muted">
                {`"Turn these notes into user stories\nfor the next sprint."`}
              </pre>
              <p className="mt-2.5 text-xs text-ink-muted">
                Weakness: invents missing details, omits edge cases, no source citations.
              </p>
            </div>

            <div className="surface-card rounded-2xl border-accent/30 p-6">
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent-bright">
                Prompt v2 · Grounded + Schema + Missing-Info Flag
              </span>
              <pre className="mt-2 overflow-x-auto rounded-xl bg-canvas p-3.5 font-mono text-[11px] leading-relaxed text-accent-bright">
                {`Output strict JSON { theme, priority,\nuserStory, acceptanceCriteria[],\nsourceSnippet, missingEvidence, confidence }.\nQuote input verbatim. Flag gaps—do not guess.`}
              </pre>
              <p className="mt-2.5 text-xs text-ink-secondary">
                Result: deterministic validation, lower hallucination risk, explicit HITL gate before export.
              </p>
            </div>
          </div>
        </div>
      )}
    </DemoShell>
  );
}
