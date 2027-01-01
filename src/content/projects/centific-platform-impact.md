---
title: "Real-World Product & Technical Impact"
index: "★"
tagline: "Centific AI Annotation Platform · apna (10M+ Users) · Directi & Zendrive"
summary: "A concise breakdown of real problems diagnosed, product decisions made, and measurable outcomes shipped across 9+ years in AI data platforms, release governance, and consumer apps."
category: "Verified Career Impact"
status: "Shipped"
ownership: "Team Project"
role: "AI Quality Lead & Acting Technical PM (Centific) · SDET II (apna)"
timeframe: "2018 – Present"
dataNote: "Metrics below reflect Shivam Mishra's verified resume outcomes. No confidential client data, schemas, or proprietary screenshots are published."
deliverables:
  - "Duplicate payout billing-leak RCA & workflow fix"
  - "Annotation submit API latency reduction (18s → <5s)"
  - "Healthcare metadata web-view architectural decision"
  - "Low-code YAML automation platform (~560 checks, 6–7h → ~45m)"
  - "Weighted backlog prioritisation scorecard (+30% data-driven)"
  - "apna Mixpanel drop-off analysis (+30% engagement)"
---

> **Why this case study matters:** Alongside the 4 interactive self-initiated demos in this portfolio, these are **real, shipped product and technical execution decisions** from my work at Centific and apna—demonstrating end-to-end ownership before holding a formal PM title.

## 1. Closing a duplicate annotator payout billing leak (Centific)

- **Problem:** Annotators were occasionally receiving duplicate payouts on completed tasks, creating direct financial leakage and manual reconciliation overhead.
- **Investigation / RCA:** Traced the payout anomalies back to **reworked tasks re-entering the open queue**, where the state transition allowed the task to be picked up and billed again.
- **Product & Technical Decision:** Partnered with engineering to redesign the rework state-flow so reworked tasks route cleanly without re-entering the open payout queue.
- **Outcome:** Closed the billing leak and eliminated duplicate payout exposure on reworked items.

## 2. Cutting annotation submit API latency from 18s to under 5s (Centific)

- **Problem:** The annotation submit API degraded from **3–5 seconds to ~18 seconds**, slowing annotator throughput and risking task timeouts.
- **Investigation / RCA:** Identified heavy inline payload data as the bottleneck slowing submit requests end to end.
- **Product & Technical Decision:** Rather than blindly scaling compute, aligned with engineering on **moving payloads to blob storage and passing URL references** in the API request.
- **Outcome:** Brought submit latency **back under 5 seconds**, restoring workflow responsiveness.

## 3. Unblocking a healthcare client's image annotation programme (Centific)

- **Problem:** A healthcare client's heavy-metadata image files failed during rendering inside the existing annotation workflow, blocking programme delivery.
- **Options Considered:**
  - *Option A:* In-page HTML conversion inside the main annotation screen (high risk of bloat, regressions, and slow iteration).
  - *Option B:* A **separate annotation web view** dedicated to heavy-metadata imagery.
- **Decision:** Chose **Option B**—isolating the rendering path reduced risk to existing workflows and unblocked delivery faster.
- **Outcome:** Unblocked the healthcare image annotation programme cleanly.

## 4. Low-code YAML automation platform (~560 checks, 6–7 hrs → ~45 min)

- **Problem:** Manual and code-only regression checks consumed **6–7 hours per bi-weekly release**, creating bottlenecks and excluding non-coders from contributing coverage.
- **Product Thinking:** Built and scaled an internal self-serve platform where testers write **YAML test definitions** that Python, pytest, and Playwright execute automatically in Jenkins CI.
- **Outcome:** Scaled to **~560 automated checks per release**, cutting regression cycles from **6–7 hours to ~45 minutes**, and earning the **Team Innovation & Excellence Award (Centific)**.

## 5. Prioritisation scorecard & AI reporting platforms (Centific)

- Informally acting as Technical PM alongside the AI Product Manager:
  - Designed a **weighted prioritisation scorecard** used by product and delivery to rank backlogs (**30% more data-driven prioritisation**).
  - Co-delivered **two reporting platforms**: analytics layer (**Q1 2026**) and Apache Superset platform (**May 2026**), owning user stories, sprint delivery, and launch readiness.
  - Own bi-weekly release Go/No-Go governance (**89 critical issues stopped before production since Feb 2025**; **59 critical defects caught** in the preceding Jun 2023 – Mar 2025 phase).
  - Adopted **Claude** for requirement synthesis and weekly Jira reporting, reducing report drafting time from **2 hours to 20 minutes**.

## 6. Mixpanel drop-off analysis at apna (10M+ users)

- **Problem:** Identifying where job-seekers dropped off in high-volume app flows.
- **Action:** Analysed **Mixpanel** funnel data to pinpoint friction points and collaborated with product managers on targeted product changes and PRD updates.
- **Outcome:** Contributed to changes that **lifted engagement by 30%** while coordinating cross-functional releases across Agile and Kanban boards.
