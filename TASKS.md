# TASKS.md — Backlog

Shared backlog for all agents. Work top to bottom unless the user says otherwise. Tick `[x]` when done and committed; add discovered follow-ups under the right milestone.

Milestones follow the build plan in the local brief `private/idea.md` §12.

## Done so far (built before Git was set up)
- [x] Next.js 14 + TypeScript + Tailwind scaffold
- [x] Homepage sections: Hero, Expertise, Work, Process, About, Experience, Education, Skills, Contact, Footer
- [x] Real career content in `src/data/portfolio.ts`
- [x] 4 interactive synthetic-data demos: EvalLens AI, SpecCopilot, FlowPilot AI, LaunchDesk
- [x] 5 Markdown case studies + `/work/[slug]` template
- [x] Sitemap, robots, favicon, 404, `.env.example`
- [x] Typecheck + lint passing

## M0 — Repo & agent handoff
- [x] `git init` + first commit
- [x] Shared agent files: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `TASKS.md`, `docs/DECISIONS.md`
- [x] Keep `INTERVIEW_PREP.md` and `idea.md` private (gitignored under `private/`)
- [x] Connect GitHub remote `ShivamMishra95/Product` and push

## M1 — Ready to publish
- [ ] Add `public/resume.pdf` and set `siteConfig.links.resumePath = "/resume.pdf"` *(needs file from Shivam)*
- [ ] Set `siteConfig.links.github` to https://github.com/ShivamMishra95 and add repo links to projects
- [ ] Add social preview image (`public/og.png`, 1200×630) + Open Graph/Twitter metadata in `layout.tsx`
- [ ] Run locally and do a visual pass on desktop + mobile; fix layout issues
- [ ] Verify every link/CTA/route (no dead links, no console errors)
- [ ] Review all copy for claims Shivam is comfortable defending (e.g. "informally operating as Technical PM")
- [ ] Push to GitHub
- [ ] Deploy to Vercel; set `NEXT_PUBLIC_SITE_URL`; record URL in README

## M2 — Quality & CI
- [ ] GitHub Actions: install → typecheck → lint → build on push/PR
- [ ] Add a test runner (Vitest) + tests for `src/lib/projects.ts` and core demo logic (e.g. LaunchDesk scoring, FlowPilot state machine)
- [ ] Accessibility pass (keyboard nav, focus, contrast, headings, alt text)
- [ ] Lighthouse performance/SEO pass
- [ ] Add licence decision + deployment/rollback notes to README

## M3 — Stronger proof
- [ ] SpecCopilot: optional real LLM step via server-side route (structured JSON output, validation, fallback to synthetic mode when no key)
- [ ] Evaluation dataset + rubric for SpecCopilot, published in `docs/`
- [ ] Per-demo `docs/` (PRD, architecture diagram, limitations)
- [ ] Consider splitting the flagship demo into its own repo

## M4 — Content depth
- [ ] Writing / build-log section (Markdown, like case studies)
- [ ] Dedicated Resume and Case Studies pages if the homepage gets too long
- [ ] Ask 2–3 people to review; fix feedback; tag `v1.0.0`
