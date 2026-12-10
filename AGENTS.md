# AGENTS.md — Test Bakery website

For AI agents. Built and maintained by Sagar's agency factory (`sagargm2001-art/agency-factory`).

## About
Small bakery (handmade baked goods) in Pune, Maharashtra, India. Get customers in Pune to place bakery orders over WhatsApp. Voice: Warm, handmade, friendly, personal; small-batch and baked-with-care.

- Slug: `test-bakery` · Profile: `local-leadgen` · Modifiers: `none`
- Goal: Get customers in Pune to place bakery orders over WhatsApp · Primary CTA: Order on WhatsApp · Languages: en

## Required reading before any change
1. `docs/decisions.md`: client-approved decisions. These win over everything.
2. `docs/design-system.md`: tokens and rules (after hero approval).
3. `docs/sectionmap.md`: which file does what.
4. Skills in `.claude/skills/` (mounted for this profile). Use them.

## Rules
- Use tokens from `src/styles/tokens.css` only; no hard-coded colours/sizes.
- Smallest diff that does the job. Don't touch unrelated files.
- `npm run build` must pass; run `npm run shots` after visual changes and `npm run qa` before review.
- New routes → add to `tests/pages.ts`. New sections → `src/components/sections/` + a line in `docs/sectionmap.md`.
- Never invent business facts (prices, credentials, reviews, numbers). Use `{{TODO: …}}`.
- Respect `prefers-reduced-motion`; semantic HTML; AA contrast; works at 360px.

## Folder map
- `src/pages/`: routes · `src/layouts/Base.astro`: shell/SEO · `src/components/sections/`: sections
- `src/styles/tokens.css`: design tokens · `src/styles/global.css`: base + Tailwind theme mapping
- `public/`: static assets · `tests/`: screenshots + a11y · `lighthouserc.json`: perf budgets
- `docs/`: brief, directions, design-system, decisions, sectionmap, critique, qa-report

## Deploy
`.github/workflows/deploy.yml` builds and uploads to Cloudflare Pages on every push: `main` → production, other branches → `https://<branch>.test-bakery-site.pages.dev`. Production domain goes in the repo variable `SITE_URL`.
