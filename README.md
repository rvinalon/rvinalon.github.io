# Personal-brand website (Astro rebuild)

Source for the rebuilt personal-brand site for
[`rvinalon/rvinalon.github.io`](https://github.com/rvinalon/rvinalon.github.io):
banking architecture, BIAN, architecture decisions, and AI engineering,
explained with diagrams.

This project was prepared locally first. It is meant to be pushed to the
`rebuild/astro` branch and reviewed in a pull request. **The live site is not
touched until the rebuild is approved and merged to `master`.**

## ⚠️ Open decision: public name

The public name is **not decided yet** (Towambii, full name, or both).
`Towambii` is the working name and lives in exactly one place:

```ts
// src/config/site.ts
export const site = { name: 'Towambii', /* … */ };
```

Change it there and the header, footer, page titles, RSS, and metadata all
follow. Do not hard-code the name anywhere else.

Other open decisions before cutover:

- Domain: launch on `https://rvinalon.github.io` first, or verify/attach a
  custom domain (the GitHub profile lists `rvinalon.com`; ownership and DNS
  are unverified). If the domain changes, update `site` in
  `astro.config.mjs`, `url` in `src/config/site.ts`, and `public/robots.txt`.
- Photo: professional headshot or no photo in v1 (currently no photo).
- Employer social-media policy check before the first post/site launch.
  The employer is deliberately **not named** on the site.
- Whether the old SleepyLabs content is archived visibly or only preserved
  via a legacy Git tag (recommended: tag only).

## Stack

- [Astro](https://astro.build) (static output) + TypeScript strict
  (`astro/tsconfigs/strict`) + Markdown/MDX content collections.
- Plain CSS design tokens in `src/styles/global.css`: 8-point spacing grid,
  four-step type scale, muted ink/off-white/grey with one deep teal accent,
  light/dark mode, mobile-first, visible focus states, no stock photos, no
  glassmorphism.
- RSS (`/rss.xml`), sitemap (`@astrojs/sitemap`), `robots.txt`, canonical +
  Open Graph/Twitter metadata defaults in `src/layouts/BaseLayout.astro`.
- No analytics, no third-party embeds, no secrets.

## Local development

Requires Node `>=22.23.4` (CI and deployment use Node 24).

```sh
npm install
npm run dev      # local dev server
npm run check    # Astro + TypeScript type check
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Content workflow and approval gate

Towambii controls ideas, opinions, wording, and publishing. Drafts are
prepared for review; **nothing publishes without Towambii's approval, and the
GitHub merge is the approval gate.**

Content lives in typed collections (`src/content.config.ts`):

| Collection | Folder | Route |
| --- | --- | --- |
| `writing` | `src/content/writing/` | `/writing/<slug>/` |
| `bian` | `src/content/bian/` | `/bian/<slug>/` (ordered by `part`) |
| `projects` | `src/content/projects/` | `/projects/` index cards |

Draft rule: every entry starts as `draft: true` (the schema default).
Drafts are filtered out of index pages, article routes, RSS, and the sitemap,
so a draft cannot publish by accident. Publishing is a deliberate change of
`draft: true` → `draft: false` in a pull request that Towambii approves and
merges.

Seeded drafts (wording **not yet approved**):

- `writing/why-i-am-writing-about-architecture.mdx` — introduction/mission.
- `writing/bian-is-not-just-a-list-of-banking-apis.mdx` — BIAN launch post.
- `writing/ai-makes-code-cheaper-not-decisions.mdx` — architecture in the
  AI age.
- `bian/part-1-bian-is-not-just-a-list-of-banking-apis.mdx` — BIAN, simply
  Part 1, including the accessible boundaries → service domains → APIs SVG
  diagram (`src/components/BianBoundariesDiagram.astro`).
- Three candidate `projects/` entries (Data Integration Patterns, Agent UI
  Prototype, Architecture Requirements Questionnaire) with no public links
  until their descriptions are approved.

Editorial flow: idea → draft article/post → Towambii edits and approves the
exact wording → merge to publish → repurpose (LinkedIn/Shorts) from the
approved text.

## Pages

Home, About, Writing index + article route, BIAN landing + lesson route
(with previous/next), Projects index, 404. Contact is the footer/contact
section linking to LinkedIn and GitHub — no contact form in v1. Videos and
Speaking pages are added only when real content exists.

## GitHub Actions

- `.github/workflows/ci.yml` — pull-request (and `rebuild/astro` push) build
  check: `npm ci`, `npm run check`, `npm run build`. Never deploys.
- `.github/workflows/deploy.yml` — on push to `master`, builds with the
  official `withastro/action` and deploys to GitHub Pages via
  `actions/deploy-pages`.

## Cutover notes (do not skip steps)

1. Tag the current production state before merging, e.g.
   `legacy-sleepylabs-2019`, so the old compiled site can be restored.
2. Push this source to branch `rebuild/astro`; open a pull request; review
   copy, name decision, and mobile rendering.
3. Check the employer's social-media policy; confirm no internal or
   client-specific material and no family details anywhere on the site.
4. Approve and merge to `master` (the merge is the publishing approval).
5. In the repository **Settings → Pages**, switch the publishing source to
   **GitHub Actions**. This is a deliberate manual step; no workflow here
   changes Pages settings.
6. Verify `https://rvinalon.github.io`, RSS, sitemap, canonical URLs, and
   social-card metadata.
7. Attach the custom domain later if chosen: update the three URL locations
   listed under "Open decision", configure DNS, enforce HTTPS, then update
   the LinkedIn and GitHub profile links.
8. Rollback if needed: revert the merge, or redeploy the legacy tag state.
   Do not delete old history during the rebuild.
