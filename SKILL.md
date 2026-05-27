---
name: founder-docs
description: |
  Generate a complete founder documentation suite for a web project: strategy doc, setup guide, README, plus a single combined HTML doc and a code-walkthrough HTML. Only trigger when the user explicitly invokes this skill by name ("use founder-docs", "run founder-docs", "founder-docs") or clearly asks for the full documentation suite (e.g. "generate the full doc suite", "create all project docs with HTML pages"). Do NOT trigger for partial requests like "document this function", "add a README", or general documentation questions.
---

# App Founder Guide

Generate a complete documentation suite for any web project: three markdown docs, one combined HTML doc with light/dark theme, and a separate HTML code-walkthrough page.

## What This Skill Produces

| File | Purpose |
|------|---------|
| `strategy.md` | Strategy & feature guide — vision, features, schema, tech stack, roadmap, file structure |
| `setup.md` | Step-by-step setup guide — every service, env var, SQL, deployment, checklist |
| `README.md` | Project overview — stack, features, quick start, structure, scripts |
| `docs/index.html` | Combined documentation — sticky top tabs for **Overview**, **Strategy**, **Setup** (with persistent checklist), and **Flow** (interactive diagram); light + dark theme toggle |
| `docs/code-wiki.html` | Code walkthrough — clickable file tree with per-file purpose, exports, dependencies, and call sites |

Two HTML files. Five sections of content. No marketing slop.

---

## Phase 1: Codebase Discovery

Before writing any documentation, thoroughly explore the project. This is the most important phase — the quality of the docs depends entirely on understanding the codebase.

### What to discover

Run these explorations in parallel where possible:

**1. Project metadata**
- Read `package.json` / `requirements.txt` / `Cargo.toml` / `pyproject.toml` — extract ALL dependencies, scripts, project name, version
- Read any existing `README.md`, `.env.example`, `docker-compose.yml`
- **Find the project logo.** Glob in this priority order and pick the first match:
  1. `public/logos/*-icon.svg`, `public/logos/icon.svg`, `public/logos/logo.svg`
  2. `public/icon.svg`, `public/logo.svg`, `public/favicon.svg`
  3. `src/assets/logo*.svg`, `assets/logo*.svg`, `static/logo*.svg`
  4. PNG fallbacks at the same paths (`*-icon.png`, `logo.png`, etc.)
  - Prefer square icons over wordmarks. Prefer SVG over PNG.
  - Record the file path and (if SVG) the file size — Phase 3 uses this.
  - If nothing is found, note it; Phase 3 falls back to a generated gradient mark.

**2. Application structure**
- Glob for all page/route files: `src/app/**/page.tsx`, `pages/**/*.tsx`, `app/**/*.py`, `routes/**/*`
- Glob for all component files: `src/components/**/*`, `components/**/*`
- Glob for hooks, utilities, middleware: `src/hooks/*`, `src/lib/*`, `src/middleware.*`
- Count files per directory to understand the project's shape

**3. Database & data layer**
- Find migrations: `migrations/**/*.sql`, `prisma/schema.prisma`, `drizzle/**/*`, `supabase/migrations/*`
- Find models/schemas: `models/**/*`, `schema/**/*`, `types/**/*`
- Read schema files to extract table names, columns, relationships

**4. Configuration & deployment**
- Read config files: `next.config.*`, `vite.config.*`, `tailwind.config.*`, `vercel.json`, `Dockerfile`
- Find auth setup: search for OAuth, JWT, session, auth provider references
- Read `.env.example` or `.env.local.example` for required environment variables
- Find CSS/theme files for brand colors (to use in HTML pages)

**5. Features & API**
- Glob for API routes: `api/**/*`, `routes/**/*`
- Read key pages to understand features
- Identify admin vs public routes
- Find any revenue/monetization features (subscriptions, payments, featured listings)

**6. Packages & Workflows (for the Flow section)**
- Identify all distinct packages/services/layers: frontend app, API routes, database, auth provider, email service, storage, external APIs, background jobs, etc.
- For each major user-facing action, trace the full call chain: which package triggers it, which packages it touches in sequence, what data is passed at each step
- Aim for 5–10 named flows covering the most important user journeys (e.g. "Sign Up", "Invite User", "Submit Form", "Process Payment", "Send Notification")

**7. File-by-file notes (for the Code Wiki)**
- For each meaningful source file Claude reads during discovery, capture: `path`, one-sentence `purpose`, key `exports` (functions / components / types), `imports` worth surfacing (external libs + internal modules), and best-effort `called-by` (grep for the export names across the repo)
- Skip generated files, vendored code, lockfiles, and trivial barrel re-exports

### Output of discovery

Organize findings into these categories (used as input for all docs):
- **Project name & description**
- **Complete dependency list** (with versions)
- **All routes/pages** (grouped: public, admin, API, auth)
- **All components** (grouped by directory)
- **Database tables** (with columns if available)
- **Environment variables** (with descriptions)
- **Auth method** (OAuth, JWT, etc.)
- **Deployment target** (Vercel, AWS, Docker, etc.)
- **Brand colors** (from CSS/theme config, or use defaults)
- **Available scripts** (from package.json)
- **File notes** (for the Code Wiki)

---

## Phase 2: Generate Markdown Documentation

### A. strategy.md — Strategy & Feature Guide

Use this structure. Adapt sections based on what's relevant to the project. Skip sections that don't apply (e.g., skip "Revenue Streams" for open-source tools with no monetization).

```markdown
# Strategy & Feature Guide — [Project Name]

## Vision
[1-2 paragraph description of what this project is and why it exists]

## Competitive Landscape (if applicable)
| Competitor | Key Feature | Weakness |
|-----------|------------|----------|
| [name] | [what they do] | [gap we fill] |

## Revenue Streams (if applicable)
### Stream 1: [Name] ($X/mo)
- What, where, how
### Stream 2: ...

## Feature Map
### Core Public Features
#### 1. [Feature Name]
- **Route:** `/path`
- **Features:** [bullet list]

### Admin Features
#### N. [Feature Name]
...

### Infrastructure Features
#### N. [Feature Name]
...

## Database Schema ([N] Tables)
### Tables
| Table | Purpose |
|-------|---------|
| `name` | description |

### Key Columns (if schema is known)
| Column | Type | Purpose |
|--------|------|---------|

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Framework | [name + version] |
| ... | ... |

## Roadmap (if applicable)
| Timeline | Milestones | Target |
|----------|-----------|--------|

## File Structure
[Full tree with comments for key files]
```

### B. setup.md — Setup Guide

```markdown
# Site Configuration Guide — [Project Name]

## 1. [First Service Setup] (e.g., Database)
[Step-by-step instructions]

## 2. [Second Service] (e.g., Auth Provider)
[Step-by-step with sub-steps]

## 3. Environment Variables
| Variable | Description | Where to Find |
|----------|-------------|---------------|
| `VAR_NAME` | what it does | where to get it |

## 4. [Additional Setup Steps]
...

## 5. Seed Data (if applicable)
```sql
-- Insert statements
```

## 6. Deployment
[Platform-specific instructions]

## Schema Reference
### Tables Summary
| Table | Purpose | RLS |
|-------|---------|-----|

### Functions
| Function | Purpose |
|----------|---------|

## Useful Queries
### [Query Name]
```sql
SELECT ...
```

## Checklist
### Initial Setup
- [ ] Step 1 done
- [ ] Step 2 done
### Content Setup
- [ ] First content created
### Deployment
- [ ] Deployed and verified
```

### C. README.md — Project Overview

```markdown
# [Project Name]
[One-line description]

**Strategy:** [positioning statement if applicable]

## Stack
- **Framework:** [name + version]
- **Styling:** [CSS framework]
- **Database:** [database + features]
- **Auth:** [method]
- [additional deps]

## Features
### Public
- **[Feature]** — description
### Admin
- **[Feature]** — description
### Infrastructure
- **[Feature]** — description

## Quick Start
```bash
[install command]
[env setup command]
[dev server command]
```

## Setup Guide
See **[setup.md](./setup.md)** for complete setup.

## Strategy & Features
See **[strategy.md](./strategy.md)** for full strategy document.

## Database
| Table | Purpose |
|-------|---------|

## Project Structure
```
[tree]
```

## Scripts
```bash
[available npm/make/etc scripts]
```
```

---

## Phase 3: Generate HTML Pages

This skill produces exactly **two** HTML files. Read `references/design.md` for the complete design system — token pair (dark + light), shared components, and JS snippets for theme toggle, scroll-spy, accordion, flow diagram, and code-wiki interactions.

### Anti-slop rules (apply to every HTML output)

These rules are non-negotiable. If a project's content doesn't fit, drop it — do not pad.

1. **Each fact appears once.** Tech stack, file tree, database tables, and quick-start commands each live in exactly one section. Other sections link to that section via in-page anchor (`<a href="#overview-stack">`) instead of restating.
2. **Skip subsections you can't substantiate** — *unless* they belong to Strategy. For Strategy's **Competitors** and **Roadmap**:
   - **Competitors:** if the product space is clear (B2B SaaS, dev tool, marketplace, monitoring, etc.), populate the table with 3–6 named competitors from domain knowledge. Mark each *inferred* row with a small italic note (`*Inferred from product space — verify before publishing*`) so the reader knows it isn't sourced from the codebase.
   - **Roadmap:** derive 3–6 items from concrete signals in the project: (a) `TODO`/`FIXME`/`XXX` comments, (b) env vars / configs referencing services that aren't wired into code yet, (c) "Coming soon" / "Future" / "Planned" mentions in README or landing copy, (d) feature-flagged code paths. Each roadmap row should cite its source signal. If fewer than 3 signals are found, skip the section entirely.
   - For Revenue, Admin features, and other sections, the original rule stands — skip rather than fabricate.
3. **No marketing language.** No "Built In From Day 1", no eyebrow tags above section titles, no CTA buttons in a project doc, no hero subtitles. The hero is just `<h1>ProjectName</h1>` + one-line tagline.
4. **Cap card density.** Card grids show ≤12 cards. If a project has 50 dependencies, render them as a `.styled-table` instead of a card stack.
5. **Cap copy length.** Section descriptions ≤140 chars. Card descriptions ≤80 chars. Anything longer belongs in the related `.md` file, not the HTML.

### Logo embedding

Both `docs/index.html` and `docs/code-wiki.html` show a brand mark in the top-left of the topnav next to the project name. Use the logo discovered in Phase 1:

- **SVG ≤ 8 KB:** inline the SVG directly inside `<span class="topnav-brand-mark">` so the page stays self-contained and the logo recolors with the active theme. Strip any width/height attributes from the inlined `<svg>` so it fills the 22×22 slot — keep `viewBox` intact.
- **SVG > 8 KB or PNG:** copy the file to `docs/logo.<ext>` (alongside the HTML) and reference it as `<img src="./logo.svg" alt="…" width="22" height="22">` inside the brand mark slot.
- **No logo found:** keep the default gradient square already defined in `references/design.md`.

Apply identically to both HTML pages so the brand mark is consistent.

### Color customization

Extract the project's brand colors from CSS/theme config. If found, replace `--primary` / `--primary-rgb` (and optionally `--secondary` / `--secondary-rgb`) in **both** the dark and light token blocks defined in `references/design.md`. For light mode, darken the primary until it has at least AA contrast against `#FFFFFF`. If no brand colors are detectable, keep the defaults.

### A. `docs/index.html` — Combined Documentation

A single self-contained HTML page with a sticky top tab nav switching between four in-page sections. All sections live in the same DOM; the tabs scroll-spy.

**Top-level layout:**

```
<topnav>
  ProjectName    [ Overview | Strategy | Setup | Flow ]    [☀/🌙]
</topnav>
<main>
  <section id="overview"> ... </section>
  <section id="strategy"> ... </section>
  <section id="setup">    ... </section>
  <section id="flow">     ... </section>
</main>
```

**Section: Overview** (the "what is this project" section — consumed first)

1. Hero — `<h1>` with project name (gradient applied), one-line description, nothing else.
2. Stack grid — card per dependency, version badge. **This is the canonical stack section** — Strategy section links here.
3. Features — grouped cards (public / admin / infra) using accent-colored group labels.
4. Quick Start — single terminal block, copy button. **Canonical** — Setup links here for its first step.
5. Database summary — `.styled-table` with table name + purpose. **Canonical** — Strategy links here.
6. File structure — collapsible tree at the bottom. **Canonical** — no other section restates it.

**Section: Strategy**

This section is intentionally broader than just "what we sell" — it covers Vision, the competitive landscape, features in depth, the agent/data model where relevant, and forward-looking plans. See the relaxed anti-slop rule above: Competitors and Roadmap should usually be populated, not skipped.

1. Vision — single quote-style card with gradient left border, 2–3 sentences explaining what makes the project distinct.
2. Competitive landscape — `.styled-table` with columns *Competitor / Their angle / Where this project differs*. Aim for 3–6 rows. If any row is inferred from domain knowledge rather than the codebase, append the italic marker described in anti-slop rule #2.
3. Revenue streams — 2-col card grid with pricing badges *(skip if no monetization signals are present)*.
4. Features in depth — accordion sections (Public / Admin / Infra) with route + bullet list per feature.
5. Domain-specific deep dive — if the project has a non-obvious core abstraction (an agent roster, a state machine, a scoring system, a permission model, a contract spec), document it here as a `.styled-table` or labeled list. Examples: agent roster for an AI app, indicator catalog for a trading tool, role matrix for a multi-tenant SaaS. Skip if the project doesn't have one.
6. Database key columns — `.styled-table` with type badges *(only if columns were discovered; do not restate the Overview table-summary)*.
7. Roadmap — table or horizontal timeline with columns *Item / Source signal / Status*. Source signal cites where the planned work was discovered (e.g. `TODO in src/lib/auth.ts:42`, `unused env key AGENTFIELD_API_KEY`, `README §"Coming soon"`). Aim for 3–6 rows. Skip if fewer than 3 concrete signals are found.

**Section: Setup**

1. Numbered step sections — each with badge, title, content.
2. Code blocks — terminal-styled, copy buttons, collapsible if long.
3. Env vars — `.styled-table`.
4. Schema reference — table with RLS badges *(skip if no RLS or no DB)*.
5. Query cards — collapsible, copy buttons *(skip if no useful queries)*.
6. Checklist — localStorage-persisted checkboxes with a progress bar at the top of this section. Storage key: `founder-docs:<project-name>:setup-checklist`.

**Section: Flow** (interactive diagram embedded in the combined doc)

A two-panel layout inside the Flow section:

- **Left (flex: 1):** SVG canvas. Vertical columns = architectural layers (Frontend / API / Database / External). Column headers above nodes. Legend row at top. On flow selection, active nodes glow with their type color; active edges turn amber with numbered circles.
- **Right (320px fixed within the section):** FLOWS list (top ~40%) + STEPS detail (bottom ~60%). Selected flow gets an amber left border. STEPS shows all steps at once with step number, "Package A → Package B", function name, plain description, file path chip.

No prev/next controls. All steps always visible when a flow is selected.

**JSON data** is embedded as `<script type="application/json" id="flow-data">…</script>` inside the Flow section, using the same schema as before:

```json
{
  "columns": [
    { "index": 0, "label": "Frontend" },
    { "index": 1, "label": "API" },
    { "index": 2, "label": "Database" },
    { "index": 3, "label": "External" }
  ],
  "packages": [
    { "id": "web",   "label": "Web App",    "description": "Next.js / React",    "type": "frontend", "col": 0, "row": 0 },
    { "id": "api",   "label": "API Routes", "description": "Server handlers",    "type": "backend",  "col": 1, "row": 0 },
    { "id": "db",    "label": "Database",   "description": "Supabase / Postgres","type": "database", "col": 2, "row": 0 },
    { "id": "auth",  "label": "Auth",       "description": "Supabase Auth / JWT","type": "service",  "col": 1, "row": 1 },
    { "id": "email", "label": "Email",      "description": "Resend / SendGrid",  "type": "external", "col": 3, "row": 0 }
  ],
  "flows": [
    {
      "id": "invite-user",
      "label": "Invite New User",
      "category": "User Management",
      "description": "Admin sends invite link to a new team member",
      "steps": [
        { "order": 1, "from": "web",  "to": "api",   "fn": "POST /api/invite",    "description": "Submit email + role",  "file": "app/api/invite/route.ts" },
        { "order": 2, "from": "api",  "to": "db",    "fn": "INSERT user_invites", "description": "Store token + expiry", "file": "lib/db/invites.ts" },
        { "order": 3, "from": "api",  "to": "email", "fn": "sendInviteEmail()",   "description": "Deliver invite link",  "file": "lib/email.ts" }
      ]
    }
  ]
}
```

**Node layout:** `col` = horizontal column (0 = leftmost). `row` = vertical slot within column (0 = top). Columns 200px apart; rows 130px apart.

**Node types → accent colors:** `frontend → --primary`, `backend → --blue`, `database → --purple`, `service → --green`, `external → --muted`.

**Key principles for the Flow section:**
- Every package must exist in the real codebase — never fabricate one.
- Every step's `fn` and `file` come from actual function signatures and file paths.
- If fewer than 3 packages are identifiable, **omit the Flow tab entirely** (remove the tab link and the section) and note the limitation at the bottom of Overview.

### Theme toggle

- A toggle button in the top-right of `<topnav>` flips `data-theme="dark"` ↔ `data-theme="light"` on `<html>`.
- Preference persists in `localStorage` under the key `founder-docs:theme`.
- On first load, respect the saved value if present; otherwise use `prefers-color-scheme`.
- The full JS snippet is in `references/design.md` (Theme Toggle component).

### B. `docs/code-wiki.html` — Code Walkthrough

A separate page dedicated to explaining the codebase to a reader who didn't write it. Same top nav as `index.html` (with a single "← Back to docs" link replacing the section tabs), same theme toggle, same token system.

**Layout — 2 panels:**

- **Left (260px fixed):** clickable file tree, grouped by directory. Files Claude actually read during discovery only. Click a file to load it in the right panel. Visual state: hover, selected.
- **Right (flex: 1):** detail panel for the selected file showing:
  - File path (mono font)
  - **Purpose** — one sentence
  - **Exports** — list of functions / components / types this file exposes, each with its signature
  - **Depends on** — key external libs + internal modules (clickable: internal modules navigate to that file in the wiki)
  - **Called by** — best-effort reverse lookup (grep for the export names); show file paths as chips, clickable when the chip is itself in the wiki
  - **Notes** — optional, only when there's a hidden constraint / invariant worth flagging (e.g. "Token signing uses HS256 — keep env.JWT_SECRET ≥ 32 chars")

**Data shape** — embed a single JSON blob as `<script type="application/json" id="wiki-data">`:

```json
{
  "files": [
    {
      "path": "src/lib/auth.ts",
      "purpose": "JWT signing + refresh token rotation.",
      "exports": [
        { "name": "signToken", "signature": "(payload: TokenPayload) => string" },
        { "name": "verifyToken", "signature": "(token: string) => TokenPayload | null" }
      ],
      "dependsOn": ["jsonwebtoken", "env.JWT_SECRET"],
      "calledBy": ["app/api/auth/login/route.ts", "app/api/auth/refresh/route.ts"],
      "notes": "Uses HS256. JWT_SECRET must be ≥ 32 chars or signing throws at boot."
    }
  ]
}
```

**Generation rules:**

- Only include files actually read during discovery. Never invent purpose / exports / call sites.
- Skip generated files (e.g. `*.generated.*`, `dist/`, `build/`), vendor directories (`node_modules/`, `vendor/`), lockfiles, and trivial barrel re-exports (`index.ts` whose only content is `export *`).
- If fewer than ~5 meaningful source files were discovered (very tiny projects, static sites), **omit `code-wiki.html` entirely** and add one line at the bottom of Overview noting: *"Code Wiki skipped — too few source files."*

---

## Key Principles

1. **Discover first, write second.** Never assume project structure — always explore.
2. **Skip irrelevant sections.** Not every project has revenue streams or competitors. Adapt.
3. **Self-contained HTML.** Only external dependency is Google Fonts (Inter + JetBrains Mono).
4. **Responsive.** All HTML pages work on mobile (tab nav scrolls horizontally under 700px; code-wiki collapses tree to a top accordion).
5. **Interactive.** Theme toggle, copy buttons, collapsible sections, localStorage checklist, scroll spy, clickable file tree.
6. **Accurate.** Every dependency, route, component, table, package, flow step, and file note mentioned must exist in the codebase.
7. **No slop.** Anti-slop rules in Phase 3 are not optional.
