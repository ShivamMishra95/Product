# Shivam Mishra — AI PM, Technical PM & Product Manager Portfolio

A Git-backed portfolio website tailored for **AI Product Manager**, **Technical Product Manager**, and **Product Manager** roles—combining Shivam Mishra's verified career impact (Centific, apna, Zendrive, Directi) with **4 live, interactive product prototypes** and **5 Markdown case studies**.

## What's Inside
- **Homepage (`/`):** Midnight-navy dark editorial theme, sticky scrollspy header with mobile hamburger menu, role-priority hero, focus areas, 2×2 featured product builds, real-world impact cards, 6-step process strip, About narrative, Experience timeline, Education & Recognition, Capabilities & Tooling, and Contact card.
- **4 Live Interactive Demos:**
  - `/demos/evallens-ai` — **EvalLens AI** (AI discovery & feedback engine with 4 Recharts visualizations, filters, and source-linked evidence drawer)
  - `/demos/speccopilot` — **SpecCopilot** (Feedback-to-PRD studio with mandatory human approval gates, eval rubric comparison chart, and Markdown/CSV export)
  - `/demos/flowpilot-ai` — **FlowPilot AI** (Workflow triage pipeline with human approval gate, failure injection, idempotent retry, and run-outcome chart)
  - `/demos/launchdesk` — **LaunchDesk** (Weighted prioritisation scorecard with live sliders, Impact-vs-Effort scatter chart, Go/No-Go release gate, RAID log, and copyable exec report)
- **5 Case Studies (`/work/[slug]`):**
  - `/work/evallens-ai`, `/work/speccopilot-assistant`, `/work/flowpilot-ai`, `/work/launchdesk-delivery`, `/work/centific-platform-impact`
- **Working with AI agents:** see [AGENTS.md](./AGENTS.md), [TASKS.md](./TASKS.md), and [docs/DECISIONS.md](./docs/DECISIONS.md).

## Quick Start
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

## Quality Checks
```bash
npm run typecheck
npm run lint
npm run build
```

## Updating Details Before Publishing
1. Open `src/data/portfolio.ts`:
   - Add your GitHub profile URL to `siteConfig.links.github`.
   - Drop your chosen PM resume PDF at `public/resume.pdf` and set `siteConfig.links.resumePath: "/resume.pdf"`.
2. Deploy for free on **Vercel**:
   - Push this folder to a GitHub repository.
   - Sign in to [vercel.com](https://vercel.com), import the repo, and click **Deploy**.
   - Optionally set `NEXT_PUBLIC_SITE_URL` to your deployed `.vercel.app` URL.

## Credibility & Data Notice
- Real work outcomes (89 critical issues stopped, ~560 CI checks, 6–7h → ~45m regression, 18s → <5s submit API, duplicate payout RCA, healthcare viewer decision, apna +30% engagement) come directly from Shivam Mishra's resumes.
- All 4 interactive demos run exclusively on **clearly labelled synthetic datasets** in browser state.
- Personal phone number is intentionally omitted from the public site for privacy; email and LinkedIn are included.
