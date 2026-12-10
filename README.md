# michellemayes.me

Personal site for Michelle Mayes, built with [Astro](https://astro.build) and deployed on [Vercel](https://vercel.com).

## Pages

| Route | What's there |
| :-- | :-- |
| `/` | Hero with live GitHub stats, the open source showcase, the shipping log, and the latest writing |
| `/projects` | The showcase plus every other public repo, filterable by language |
| `/blog`, `/blog/[slug]` | Writing, with a table of contents and reading progress on long posts |
| `/about` | Bio, career path, and GitHub activity |
| `/resume` | The PDF, inline on desktop and as a download on phones |

`/` and `/projects` render on request with a 5-minute CDN cache, so new repos and star counts appear without a redeploy. Everything else is prerendered.

## Features

- **Light and dark themes.** Follows the system setting until a visitor picks one with the header toggle; the choice is saved and applied before first paint.
- **Command palette.** <kbd>⌘K</kbd>, <kbd>Ctrl K</kbd> or <kbd>/</kbd> opens search across pages, posts, open source projects and actions (toggle theme, copy email, book a chat, download the resume).
- **Page transitions.** Cross-document view transitions, no client router.
- **Resilient GitHub data.** Live data comes from the GitHub API. When it fails, the site falls back to `src/data/projects-snapshot.json` and `src/data/home-snapshot.json`.
- **Shipping log copy.** With `OPENROUTER_API_KEY` set, repo descriptions are rewritten around the problem each project solves; without it, GitHub descriptions are used.

## Structure

```
src/
├── components/     Header, Footer, Hero, OpenSourceShowcase, ShippingLog, CommandPalette, Icon
├── content/blog/   Posts (Markdown/MDX)
├── data/           showcase.ts (curated open source copy) and the GitHub snapshots
├── layouts/        Page.astro, the shell every page uses
├── lib/            GitHub, stats, timeline, language colors, icons
├── pages/
└── styles/         global.css (tokens, themes, primitives) and prose.css (post typography)
```

## Design system

Tokens live at the top of `src/styles/global.css`, with a dark override under `[data-theme='dark']`. Use the tokens rather than raw colors so both themes stay in step.

- **Type:** Fraunces (display, variable with optical size and soft axes), Inter (UI and body), JetBrains Mono (labels and dates), all self-hosted with Fontsource.
- **Color:** warm paper and ink neutrals, one iris accent, marigold for stars, and five project hues (`--hue-violet`, `--hue-leaf`, `--hue-amber`, `--hue-rose`, `--hue-sky`).
- **Primitives:** `.container`, `.section`, `.section-head`, `.page-head`, `.kicker`, `.btn` (`-primary`, `-ghost`), `.text-link`, `.chip`, `.lang-dot`, `.reveal`.

## Development

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Production build |
| `npm test` | Run the tests |

Optional environment variables: `GITHUB_TOKEN` (higher rate limits and private repos in the shipping log) and `OPENROUTER_API_KEY`.

To add a project to the showcase, add an entry to `SHOWCASE` in `src/data/showcase.ts`. Star counts come from GitHub; only the copy lives there.
