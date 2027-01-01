# AGENTS.md — Shared instructions for every AI coding agent

This is the **single source of truth** for Claude Code, Codex, Gemini / Antigravity, or any other agent working in this repo. `CLAUDE.md` and `GEMINI.md` only point here. Update this file, not those.

## Start-of-session checklist
1. Read this file, then [`TASKS.md`](TASKS.md) and [`docs/DECISIONS.md`](docs/DECISIONS.md).
2. Product brief and long-term vision: `private/idea.md` (local only, see **Private folder** below). Read it if it exists; don't rewrite it unless asked. If it's missing (e.g. a fresh clone), carry on with this file and `TASKS.md`.
3. Run `git status` and `git log --oneline -10` to see what the previous agent did.
4. Pick the **next unchecked task** in `TASKS.md` (or the one the user names). Work on one task at a time.

## End-of-session checklist
1. `npm run typecheck && npm run lint && npm run build` all pass.
2. Tick the task in `TASKS.md`; add new follow-ups you discovered.
3. Record any non-obvious choice in `docs/DECISIONS.md` (date, decision, why).
4. Commit with a conventional message (`feat:`, `fix:`, `docs:`, `chore:`, `test:`) describing the real change. Never commit secrets.

## Project
Personal portfolio for **Shivam Mishra**, targeting AI Product Manager, Technical Product Manager, and Product Manager roles. A homepage, Markdown case studies, and 4 interactive demos running on synthetic data.

## Stack
- Next.js 14 (App Router) + React 18 + TypeScript (strict)
- Tailwind CSS 3 (design tokens in `tailwind.config.ts`, globals in `src/app/globals.css`)
- `recharts` for charts, `lucide-react` for icons
- `gray-matter` + `react-markdown` + `remark-gfm` for case studies
- Hosting target: Vercel (not deployed yet)
- Node package manager: **npm** (keep `package-lock.json`; don't switch to yarn/pnpm)

## Commands
```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run lint       # next lint
npm run build      # production build
```

## Layout
```
src/app/                    routes: / , /work/[slug], /demos/<name>, sitemap, robots, 404
src/components/             homepage sections (Hero, WorkSection, Experience, Contact, ...)
src/components/demos/       the 4 interactive demos (client components, browser state only)
src/content/projects/*.md   case studies; frontmatter shape = ProjectFrontmatter in src/lib/projects.ts
src/data/portfolio.ts       ALL site copy: siteConfig, links, projects, experience, skills
src/lib/projects.ts         Markdown loader for case studies
public/                     static assets (resume.pdf, og image) — to be added
docs/                       DECISIONS.md and future PRDs/architecture notes
```

## Conventions
- Site copy lives in `src/data/portfolio.ts` or `src/content/projects/*.md`, not hard-coded in components.
- Path alias `@/*` → `src/*`.
- Demos are client-only and run on synthetic data. Any future LLM call goes through a **server-side** route handler with the key in an env var. Never expose keys to the browser. Document new env vars in `.env.example`.
- Keep the existing dark editorial theme and Tailwind tokens; don't introduce a second styling system or UI library without a recorded decision.
- Accessibility: semantic headings, visible focus, alt text, keyboard-usable controls.
- Small, reviewable changes. No giant rewrites.

## Credibility rules (non-negotiable)
- Never invent employers, titles, metrics, users, customers, or outcomes. Real career numbers come only from Shivam's resume and are already in `portfolio.ts`. Ask before adding new ones.
- Label self-initiated projects as self-initiated and synthetic data as synthetic.
- Don't copy another person's portfolio copy, code, layout, or assets.
- Never publish confidential employer data.
- Don't fabricate commit history, stars, or activity.

## Private folder (`private/`) — read locally, never publish
`private/` holds Shivam's local-only material: the product brief (`idea.md`), reference-site notes, and interview prep. It is gitignored.
- Agents **may read** it for context when running on Shivam's machine.
- **Never** commit it, force-add it (`git add -f`), move or copy its files out of it, or quote its contents in committed files, commit messages, PRs, issues, or the live site.
- Never name or link the reference portfolio it mentions in anything public.

## Git and publishing
- Commit locally as often as is useful (small, honest commits; never backdated).
- **Do not `git push`, open PRs, or deploy (Vercel or otherwise) unless Shivam explicitly asks in the current session.** The GitHub repo `ShivamMishra95/Product` is public.
- Before any push, check `git status` and `git diff --cached --stat` and make sure nothing from `private/`, `.env*`, or build output is staged.

## Do not
- Commit `.env*` (except `.env.example`), `node_modules`, `.next`, or `private/`.
- Add auth, databases, payments, or extra infrastructure unless a task requires it.
- Upgrade Next/React major versions without a recorded decision.
