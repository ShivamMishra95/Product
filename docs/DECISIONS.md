# Decision log

Append new decisions at the bottom. Format: date · decision · why. Agents: don't re-open a recorded decision unless the user asks.

| Date | Decision | Why |
|---|---|---|
| 2026-12 | Next.js 14 (App Router) + TypeScript + Tailwind, hosted on Vercel | Matches the product brief's default stack; good preview deploys; one framework only |
| 2026-12 | Positioning: AI PM first, then Technical PM and PM | Best fit for Shivam's Centific AI data-platform experience |
| 2026-12 | Dark midnight-navy editorial theme | Chosen during the initial Gemini build |
| 2026-12 | 4 demos (EvalLens AI, SpecCopilot, FlowPilot AI, LaunchDesk) run on synthetic data in browser state, no backend | Zero hosting cost, no secrets, honest labelling; real LLM calls deferred to M3 |
| 2026-12 | Case studies as Markdown files with frontmatter (gray-matter), not MDX | Simple to edit by hand or by any agent |
| 2026-12 | Contact via email + LinkedIn links, no form; phone number not published | No spam/backend needed; privacy |
| 2026-12-19 | `AGENTS.md` is the single instruction file; `CLAUDE.md`/`GEMINI.md` point to it; `TASKS.md` is the shared backlog | Lets Claude Code, Codex, and Gemini/Antigravity pick up work from the repo, not from chat history |
| 2026-12-19 | `INTERVIEW_PREP.md` moved to gitignored `private/` | Personal interview prep shouldn't be in a public repo |
| 2027-01-01 | Product brief `idea.md` moved to gitignored `private/`; agents read it locally but never publish it | It contains a personal reference-site link meant for Shivam only |
| 2027-01-01 | GitHub repo: `ShivamMishra95/Product` (public). Agents push/deploy only when Shivam asks | Keep control of what goes public |
