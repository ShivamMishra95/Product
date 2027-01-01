---
title: "FlowPilot AI"
index: "03"
tagline: "AI Workflow & Quality Gate Workspace"
summary: "Operational workflow prototype modeling intake, AI classification, mandatory human approval, and downstream execution—with failure injection, deterministic retry, step latency tracing, and reliability charts."
category: "AI Ops · Reliability"
status: "Prototype"
ownership: "Self-Initiated"
role: "Technical Product Manager & Builder"
timeframe: "December 2026"
dataNote: "Simulates operational ticket/task runs locally in browser state using clearly labelled synthetic payloads."
demoUrl: "/demos/flowpilot-ai"
deliverables:
  - "Interactive trigger → AI triage → human gate → action simulator"
  - "Failure injection & single-click retry recovery"
  - "Live execution log with latency breakdown"
  - "Reliability & throughput chart across runs"
---

> **Try it live:** Open the [FlowPilot AI live demo](/demos/flowpilot-ai) to run sample workflows, toggle failure injection, inspect step traces, approve or reject flagged items, and trigger safe retries.

## Problem framing

Operations teams often connect email, forms, spreadsheets, and chat ad hoc. When an automated step silently fails—or when a reworked task accidentally re-enters an open queue—teams discover the damage only after customers complain or billing breaks.

## Key product & reliability principles

- **Explicit state machine:** Every task moves cleanly through `Queued → AI Triaged → Pending Review → Executed` (or `Failed → Retried`), preventing silent duplicate execution.
- **Human gate for consequential actions:** High-risk actions (billing adjustments, production escalations, client notifications) pause at **Pending Review**.
- **Deterministic retry:** Simulated failures preserve idempotency keys so retrying recovers the step without duplicating the downstream action.
- **Full observability:** Every run records per-step latency, confidence score, and audit timestamps.

## Connection to real-world experience

Directly inspired by diagnosing **duplicate annotator payouts caused by reworked tasks re-entering the open queue** and maintaining release reliability across **~560 CI checks** at Centific.
