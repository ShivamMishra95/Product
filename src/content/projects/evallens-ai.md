---
title: "EvalLens AI"
index: "01"
tagline: "AI Data & Feedback Discovery Engine"
summary: "Interactive AI discovery dashboard inspired by LLM annotation QA and customer-feedback triage: theme clustering, severity distribution, confidence trends, source-linked pain points, and prioritisation guidance on a synthetic dataset."
category: "AI Product · Analytics"
status: "Prototype"
ownership: "Self-Initiated"
role: "AI Product Manager & Builder"
timeframe: "December 2026"
dataNote: "Runs entirely on a clearly labelled synthetic dataset (160 feedback & annotation QA items across 4 product areas). No real customer or employer data is used."
demoUrl: "/demos/evallens-ai"
deliverables:
  - "Interactive multi-chart discovery dashboard"
  - "Severity, channel, and product-area filters"
  - "Source-linked insight drill-down panel"
  - "Metric definitions & synthetic eval caveats"
---

> **Try it live:** Open the [EvalLens AI live demo](/demos/evallens-ai) to filter clusters, inspect severity & confidence charts, and drill into source-linked product opportunities.

## Problem framing

Product and AI quality teams drown in unstructured feedback—support tickets, annotator flags, API error reports, and QA reviews. Manually tagging hundreds of notes hides systemic regressions (like payload latency spikes or confusing rework states) behind isolated anecdotes.

## Product concept

**EvalLens AI** turns raw operational feedback into an executive-ready discovery workspace:

- **KPI overview strip** summarizing volume, high-severity share, average model confidence, and estimated triage hours saved (modelled assumption, explicitly labelled).
- **Theme & severity breakdown charts** exposing which product areas generate the most high-impact friction.
- **Weekly trend & confidence tracking** separating rising regressions from steady-state noise.
- **Source-linked evidence drawer** where every opportunity cites concrete synthetic items instead of black-box LLM summaries.

## Success metrics & guardrails (if deployed in production)

| Metric | Type | Target / Definition |
| :--- | :--- | :--- |
| Time-to-triage | North Star | Median minutes from raw feedback intake to assigned product theme |
| Theme precision | Quality Guardrail | % of sampled clusters verified accurate by a human reviewer |
| Evidence grounding | Safety Guardrail | 100% of generated opportunities linked to ≥2 source records |
| False-alarm rate | Trust Guardrail | % of escalated spikes rejected during weekly review |

## Key trade-offs

1. **Deterministic taxonomy before free-form clustering:** Starting with auditable product areas prevents duplicate synonyms from fragmenting trend lines.
2. **Evidence-first summaries:** Every insight card exposes the underlying synthetic records so PMs never present ungrounded claims to leadership.
3. **Client-side synthetic dataset:** Lets hiring managers test filters and charts immediately with zero sign-up or external API risk.

## Connection to real-world experience

Directly informed by managing LLM training-data quality across parallel projects at Centific—where spotting patterns across annotation queues, API latency complaints, and rework tickets unlocked high-impact fixes (billing leak closure, 18s → <5s submit API).
