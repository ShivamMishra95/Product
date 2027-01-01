---
title: "SpecCopilot"
index: "02"
tagline: "AI Feedback-to-PRD & Eval Studio"
summary: "Structured feedback analysis workflow that extracts themes, problem statements, user stories, acceptance criteria, and missing-evidence flags—with mandatory human-in-the-loop approval, eval rubric chart, and Markdown/CSV export."
category: "AI PM · HITL Workflow"
status: "Prototype"
ownership: "Self-Initiated"
role: "AI Product Manager & Builder"
timeframe: "December 2026"
dataNote: "Uses a deterministic client-side structured extractor on synthetic feedback samples (zero exposed API keys). Designed so a server-side LLM route can replace the parser cleanly."
demoUrl: "/demos/speccopilot"
deliverables:
  - "Interactive feedback-to-spec pipeline"
  - "Human-in-the-loop Approve / Edit / Reject gates"
  - "Eval rubric comparison chart (v1 vs v2 prompt)"
  - "Export to Markdown PRD & CSV backlog"
---

> **Try it live:** Open the [SpecCopilot live demo](/demos/speccopilot) to test sample feedback notes, paste your own text, approve or reject extracted items, compare prompt versions, and export Markdown/CSV.

## Problem framing

Raw discovery notes take hours to convert into structured PRDs, user stories, and testable acceptance criteria—yet dropping raw notes into a generic LLM chat frequently introduces hallucinated quotes, vague requirements, and zero audit trail.

## Product design decisions

1. **Structured pipeline over blank chat:** Feedback moves through explicit stages — *Input → Extracted Themes → Draft Spec → Human Approval → Export*.
2. **Confidence & missing-info flags:** Every draft story explicitly calls out what evidence is missing before engineering commits to sprint scope.
3. **Mandatory human-in-the-loop gate:** The **Export Markdown / CSV** actions stay gated until a reviewer marks items **Approved**, preventing unverified AI drafts from leaking into Jira.
4. **Built-in evaluation & prompt history:** Compares **Prompt v1 (baseline)** vs. **Prompt v2 (grounded + schema-enforced)** across Accuracy, Completeness, Groundedness, and Edge-Case Coverage.

## Connection to real-world experience

Directly builds on my real weekly workflow at Centific, where I turned internal customer syncs into PRDs, acceptance criteria, and Jira reports drafted with Claude—cutting weekly reporting from **2 hours to 20 minutes** while keeping human review mandatory.
