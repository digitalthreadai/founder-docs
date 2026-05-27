# Changelog

## v1.0.0

Initial public release.

### Installation

- One-line install via `npx github:digitalthreadai/founder-docs`. Works on macOS, Linux, and Windows. Pass `--force` to overwrite an existing install; `--help` for usage.
- `git clone` is preserved as an alternative.

### Skill

- `SKILL.md` defines the skill with an explicit-only trigger (won't activate on partial requests like "add a README").
- Three-phase workflow: **Discover** (codebase, logo, brand colors) → **Write** (markdown) → **Polish** (HTML).
- **Anti-slop rules**: each fact appears once, empty subsections are skipped (with a relaxed rule for Strategy's Competitors and Roadmap), no marketing copy in project docs, card grids cap at 12, copy-length caps.
- **Project logo discovery**: globs `public/logos/*`, `public/icon.svg`, `app/icon.*` and similar paths. Inlines SVGs ≤ 8 KB into the topnav; copies larger or raster logos to `docs/logo.<ext>`. Falls back to a gradient brand mark using the project's detected brand colors.
- **Strategy section guidance**: Competitors populated from product-space reasoning (with `*Inferred*` markers); Roadmap derived from concrete code signals (`TODO`/`FIXME` comments, unused env keys, "Coming soon" hints).

### Design system (`references/design.md`)

- Token pair driven by `[data-theme]` on `<html>`: dark and light.
- Sticky top-tab navigation with scroll-spy.
- Theme toggle, localStorage-persisted, respects `prefers-color-scheme` on first load.
- Components: terminal/code block, card grid, styled table, accordion, file tree, localStorage checklist with progress bar, flow diagram (SVG with package columns and step-numbered active edges), code-wiki tree.
- Inter Variable + JetBrains Mono Variable.

### Output (per project)

Three markdown files at the repo root:

| File | Purpose |
|------|---------|
| `strategy.md` | Vision, competitive landscape, revenue (if applicable), feature map, database schema, tech stack, roadmap, file structure |
| `setup.md` | Step-by-step service configuration, env vars, deployment, persistent checklist |
| `README.md` | Project overview, stack, features, quick start, scripts |

Two HTML files under `docs/`:

| File | Purpose |
|------|---------|
| `docs/index.html` | Combined documentation. Sticky top tabs for Overview / Strategy / Setup (with checklist) / Flow (interactive diagram). Light + dark theme toggle. |
| `docs/code-wiki.html` | File-by-file walkthrough. Clickable file tree, per-file purpose, exports with signatures, dependencies, and reverse call-sites. |

### Marketing site

- `index.html` (+ `logo.svg`, `favicon.svg`) at the repo root: self-contained marketing landing using the same token system and components the skill produces.
- Served via GitHub Pages at https://digitalthreadai.github.io/founder-docs/.

### License

MIT.
