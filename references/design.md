# founder-docs — Design System

> **Claude:** Read this file in full before generating any output. It contains the HTML component library (Parts 1–2) and the markdown document templates (Part 3). Use Parts 1–2 when generating the two HTML files (`docs/index.html` + `docs/code-wiki.html`). Use Part 3 when generating `.md` files.

---

# Part 1: HTML Foundation

Both HTML files share the same CSS foundation and theme system.

## Tokens — light + dark

Start every HTML file with this `:root[data-theme]` pair. Replace `--primary` / `--primary-rgb` (and optionally `--secondary` / `--secondary-rgb`) in **both** blocks with the project's detected brand colors. For light mode, darken the primary until it has AA contrast against `#FFFFFF`.

```css
:root[data-theme="dark"] {
  --bg: #0A0A0F;
  --surface: #12121A;
  --surface-2: #1A1A26;
  --border: #23232F;
  --border-soft: rgba(255,255,255,0.06);
  --text: #E8E8ED;
  --muted: #8E8EA8;
  --muted-fg: #5E5E78;
  --primary: #FFD600;
  --primary-rgb: 255, 214, 0;
  --primary-on: #000;
  --secondary: #E87040;
  --secondary-rgb: 232, 112, 64;
  --green: #4ADE80;
  --blue: #60A5FA;
  --purple: #A78BFA;
  --red: #F87171;
  --shadow-lg: 0 20px 60px rgba(0,0,0,0.45);
  --shadow-sm: 0 4px 14px rgba(0,0,0,0.30);
  --glass: rgba(18,18,26,0.62);
  --code-bg: #14141F;
}
:root[data-theme="light"] {
  --bg: #FAFAFB;
  --surface: #FFFFFF;
  --surface-2: #F4F4F7;
  --border: #E4E4EC;
  --border-soft: rgba(20,20,28,0.06);
  --text: #14141C;
  --muted: #55556A;
  --muted-fg: #84849A;
  --primary: #B8930A;
  --primary-rgb: 184, 147, 10;
  --primary-on: #FFFFFF;
  --secondary: #C5571F;
  --secondary-rgb: 197, 87, 31;
  --green: #15803D;
  --blue: #2563EB;
  --purple: #7C3AED;
  --red: #DC2626;
  --shadow-lg: 0 12px 40px rgba(20,20,28,0.08);
  --shadow-sm: 0 2px 8px rgba(20,20,28,0.05);
  --glass: rgba(255,255,255,0.72);
  --code-bg: #F4F4F7;
}
html { color-scheme: light dark; }
```

## Google Fonts

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

## Base styles

```css
* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 72px; }
body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  background: var(--bg); color: var(--text); line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  transition: background 0.2s, color 0.2s;
}
code, pre, .mono { font-family: 'JetBrains Mono', monospace; }
a { color: inherit; }
::selection { background: rgba(var(--primary-rgb), 0.25); }
```

## Theme toggle (place this script in `<head>` before paint to avoid flash)

```html
<script>
  (function(){
    var KEY = 'founder-docs:theme';
    var saved = localStorage.getItem(KEY);
    var sys = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', saved || sys);
  })();
</script>
```

```html
<button class="theme-toggle" aria-label="Toggle theme" onclick="toggleTheme()">
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" class="icon-sun">
    <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
  </svg>
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" class="icon-moon">
    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
  </svg>
</button>
```

```javascript
function toggleTheme() {
  var KEY = 'founder-docs:theme';
  var cur = document.documentElement.getAttribute('data-theme');
  var next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(KEY, next);
}
```

```css
.theme-toggle {
  background: transparent; border: 1px solid var(--border);
  color: var(--text); width: 36px; height: 36px; border-radius: 8px;
  display: inline-flex; align-items: center; justify-content: center;
  cursor: pointer; transition: all 0.15s;
}
.theme-toggle:hover { border-color: var(--primary); color: var(--primary); }
.theme-toggle .icon-sun  { display: none; }
.theme-toggle .icon-moon { display: block; }
[data-theme="light"] .theme-toggle .icon-sun  { display: block; }
[data-theme="light"] .theme-toggle .icon-moon { display: none; }
```

---

# Part 2: HTML Components

Used across both HTML files. Components are kept restrained — no decorative ornament that doesn't carry information.

---

## Layout

### 1. Gradient text

```css
.gradient-text {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
}
```

### 2. Section

```html
<section id="section-id">
  <h2 class="section-title">Section Title</h2>
  <p class="section-desc">≤140-char description.</p>
  <!-- content -->
</section>
```

```css
section { padding: 3rem 1.5rem; max-width: 1200px; margin: 0 auto; }
.section-title { font-size: clamp(1.5rem, 2.4vw, 2rem); font-weight: 800; margin-bottom: 0.4rem; }
.section-desc  { color: var(--muted); font-size: 0.95rem; margin-bottom: 2rem; max-width: 640px; }
```

> No `.section-label` eyebrow tag in generated docs — section headings only. Eyebrow tags read as marketing copy in a project doc.

### 3. Top tab nav (used by `index.html`)

```html
<header class="topnav">
  <div class="topnav-brand">
    <span class="topnav-brand-mark">
      <!-- Project logo goes here. See SKILL.md §"Logo embedding".
           Inlined SVG (preferred), <img src="./logo.svg" ...>, or the
           gradient-fallback element below if no logo was discovered. -->
    </span>
    ProjectName
  </div>
  <nav class="topnav-tabs" aria-label="Sections">
    <a href="#overview" class="tab">Overview</a>
    <a href="#strategy" class="tab">Strategy</a>
    <a href="#setup"    class="tab">Setup</a>
    <a href="#flow"     class="tab">Flow</a>
  </nav>
  <button class="theme-toggle">...</button>
</header>
```

```css
.topnav {
  position: sticky; top: 0; z-index: 100;
  display: flex; align-items: center; gap: 1.5rem;
  padding: 0.65rem 1.25rem;
  background: var(--glass);
  backdrop-filter: saturate(140%) blur(14px);
  -webkit-backdrop-filter: saturate(140%) blur(14px);
  border-bottom: 1px solid var(--border-soft);
}
.topnav-brand {
  font-weight: 700; letter-spacing: -0.01em;
  display: flex; align-items: center; gap: 0.5rem;
}
.topnav-brand-mark {
  width: 22px; height: 22px; border-radius: 6px;
  display: inline-flex; align-items: center; justify-content: center;
  overflow: hidden; flex-shrink: 0;
  /* Fallback gradient — only visible when there's no inlined logo. */
  background: linear-gradient(135deg, var(--primary), var(--secondary));
}
/* When an SVG/img logo is inlined, hide the gradient so the artwork
   shows on a neutral surface. */
.topnav-brand-mark:has(svg),
.topnav-brand-mark:has(img) {
  background: transparent;
}
.topnav-brand-mark > svg,
.topnav-brand-mark > img {
  width: 100%; height: 100%; display: block;
}
.topnav-tabs  { display: flex; gap: 0.25rem; margin-left: auto; overflow-x: auto; }
.tab {
  text-decoration: none; color: var(--muted);
  padding: 0.4rem 0.85rem; border-radius: 8px;
  font-size: 0.88rem; font-weight: 500;
  transition: all 0.15s; white-space: nowrap;
}
.tab:hover  { color: var(--text); background: var(--surface-2); }
.tab.active { color: var(--primary); background: rgba(var(--primary-rgb), 0.10); }
@media (max-width: 700px) {
  .topnav { gap: 0.75rem; padding: 0.55rem 0.75rem; }
  .topnav-brand { font-size: 0.9rem; }
  .tab { padding: 0.35rem 0.6rem; font-size: 0.82rem; }
}
```

### 4. Scroll-spy JS (highlights the active tab)

```javascript
(function(){
  var tabs = document.querySelectorAll('.tab');
  var sections = Array.from(tabs).map(t => document.querySelector(t.getAttribute('href'))).filter(Boolean);
  function update() {
    var y = window.scrollY + 90;
    var cur = sections[0];
    sections.forEach(s => { if (s.offsetTop <= y) cur = s; });
    tabs.forEach(t => t.classList.toggle('active', t.getAttribute('href') === '#' + (cur ? cur.id : '')));
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();
```

### 5. Hero (project name + one-liner — nothing else)

```html
<div class="hero">
  <h1 class="hero-title gradient-text">ProjectName</h1>
  <p class="hero-tagline">One-sentence description of the project.</p>
</div>
```

```css
.hero { padding: 2.5rem 0 2rem; }
.hero-title { font-size: clamp(2rem, 4vw, 3rem); font-weight: 800; letter-spacing: -0.02em; }
.hero-tagline { color: var(--muted); margin-top: 0.5rem; font-size: 1.05rem; max-width: 640px; }
```

---

## Code & terminal

### 6. Terminal / code block

```html
<div class="terminal">
  <span class="terminal-title">title (e.g. quick start)</span>
  <button class="terminal-copy" onclick="copyCode(this)">Copy</button>
  <div class="terminal-body">
    <div><span class="prompt">$</span> <span class="cmd">npm install</span></div>
    <div><span class="comment"># comment</span></div>
  </div>
</div>
```

```css
.terminal {
  position: relative; background: var(--code-bg);
  border: 1px solid var(--border); border-radius: 10px;
  overflow: hidden; box-shadow: var(--shadow-sm);
}
.terminal-title {
  display: block; padding: 0.5rem 0.85rem;
  font-size: 0.72rem; font-weight: 600; letter-spacing: 0.06em;
  text-transform: uppercase; color: var(--muted);
  border-bottom: 1px solid var(--border-soft);
}
.terminal-body { padding: 0.85rem 1rem; font-family: 'JetBrains Mono', monospace; font-size: 0.84rem; line-height: 1.7; }
.terminal-body .prompt  { color: var(--green); }
.terminal-body .cmd     { color: var(--text); }
.terminal-body .comment { color: var(--muted-fg); }
.terminal-copy {
  position: absolute; top: 0.45rem; right: 0.5rem;
  background: transparent; border: 1px solid var(--border);
  color: var(--muted); padding: 0.2rem 0.5rem; border-radius: 5px;
  font-size: 0.7rem; cursor: pointer; transition: all 0.15s;
}
.terminal-copy:hover { border-color: var(--primary); color: var(--primary); }
```

> No macOS-style red/yellow/green window dots. They were decoration, not information.

### 7. Copy button JS

```javascript
function copyCode(btn) {
  var block = btn.closest('.terminal') || btn.closest('.code-block');
  var body  = block.querySelector('.terminal-body, .code-body');
  navigator.clipboard.writeText(body.innerText).then(() => {
    btn.textContent = 'Copied';
    setTimeout(() => btn.textContent = 'Copy', 1500);
  });
}
```

### 8. Syntax highlight classes

```css
.kw   { color: var(--primary); }
.str  { color: var(--green); }
.cmt  { color: var(--muted-fg); }
.fn   { color: var(--blue); }
.type { color: var(--purple); }
```

---

## Data display

### 9. Card grid

```css
.card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 0.85rem; }
.card {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 10px; padding: 1rem 1.1rem;
}
.card .label { font-size: 0.68rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted-fg); }
.card h3 { font-size: 0.98rem; font-weight: 700; margin-top: 0.15rem; }
.card p  { font-size: 0.83rem; color: var(--muted); margin-top: 0.35rem; }
.card .version {
  display: inline-block; font-size: 0.68rem; font-weight: 600;
  background: rgba(var(--primary-rgb), 0.10); color: var(--primary);
  padding: 0.1rem 0.45rem; border-radius: 4px; margin-top: 0.35rem;
}
```

> Cards do not lift on hover. With 12+ cards on a page, hover-lift becomes visual noise. Use lift only on cards that are interactive nav targets.

### 10. Styled table

```css
.styled-table {
  width: 100%; border-collapse: collapse; background: var(--surface);
  border-radius: 10px; overflow: hidden; border: 1px solid var(--border);
}
.styled-table th {
  text-align: left; padding: 0.65rem 1rem; background: var(--surface-2);
  font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em;
  color: var(--muted); border-bottom: 1px solid var(--border);
}
.styled-table td { padding: 0.65rem 1rem; border-bottom: 1px solid var(--border-soft); font-size: 0.88rem; }
.styled-table tr:last-child td { border-bottom: none; }
.styled-table tr:hover td { background: var(--surface-2); }
```

### 11. Type + RLS badges

```css
.type-badge {
  display: inline-block; font-size: 0.65rem; font-weight: 600;
  padding: 0.1rem 0.35rem; border-radius: 3px;
  font-family: 'JetBrains Mono', monospace;
}
.type-badge.text { background: rgba(96,165,250,0.15);  color: var(--blue); }
.type-badge.bool { background: rgba(74,222,128,0.15);  color: var(--green); }
.type-badge.int  { background: rgba(167,139,250,0.15); color: var(--purple); }
.type-badge.json { background: rgba(var(--secondary-rgb), 0.18); color: var(--secondary); }

.rls-badge {
  display: inline-block; font-size: 0.65rem; font-weight: 600;
  padding: 0.1rem 0.4rem; border-radius: 3px;
}
.rls-badge.public { background: rgba(74,222,128,0.15); color: var(--green); }
.rls-badge.admin  { background: rgba(248,113,113,0.15); color: var(--red); }
```

---

## Interactive

### 12. Accordion

```html
<div class="accordion-header" onclick="toggleAccordion(this)">
  Title <span class="count">N items</span> <span class="arrow">&#9660;</span>
</div>
<div class="accordion-body">
  <!-- content -->
</div>
```

```css
.accordion-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0.85rem 1.1rem; background: var(--surface);
  border: 1px solid var(--border); border-radius: 10px;
  cursor: pointer; font-weight: 700; margin-bottom: 0.4rem;
}
.accordion-header .arrow { transition: transform 0.2s; color: var(--muted); }
.accordion-header.open .arrow { transform: rotate(180deg); }
.accordion-body { display: none; padding: 0.4rem 0 0.6rem 0.6rem; }
.accordion-body.open { display: block; }
```

```javascript
function toggleAccordion(el) {
  el.classList.toggle('open');
  el.nextElementSibling.classList.toggle('open');
}
```

### 13. Collapsible file tree

```html
<div class="file-tree">
  <div onclick="this.nextElementSibling.classList.toggle('collapsed')" style="cursor:pointer;">
    <span class="dir">src/</span>
  </div>
  <div class="tree-children">
    <div><span class="file">index.ts</span> <span class="t-comment">entry point</span></div>
  </div>
</div>
```

```css
.file-tree {
  background: var(--code-bg); border: 1px solid var(--border);
  border-radius: 10px; padding: 1.1rem 1.25rem; font-size: 0.82rem; line-height: 1.65;
  font-family: 'JetBrains Mono', monospace;
}
.file-tree .dir  { color: var(--primary); font-weight: 600; cursor: pointer; }
.file-tree .file { color: var(--text); }
.file-tree .t-comment { color: var(--muted-fg); margin-left: 0.75rem; }
.tree-children { padding-left: 1.1rem; }
.tree-children.collapsed { display: none; }
```

### 14. localStorage checklist (Setup section)

```html
<div class="checklist-header">
  <div class="progress"><div id="progressBar"></div></div>
  <span id="progressCount">0 / 0 completed</span>
</div>
<div class="check-item" onclick="toggleCheck(this)" data-key="c1">
  <div class="check-box"></div>Step description
</div>
```

```javascript
var STORAGE_KEY = 'founder-docs:' + (window.__projectSlug || 'project') + ':setup-checklist';

function toggleCheck(item) {
  item.classList.toggle('checked');
  var data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  data[item.dataset.key] = item.classList.contains('checked');
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  updateProgress();
}
function updateProgress() {
  var items = document.querySelectorAll('.check-item');
  var done  = document.querySelectorAll('.check-item.checked').length;
  var pct   = items.length ? Math.round((done / items.length) * 100) : 0;
  document.getElementById('progressBar').style.width = pct + '%';
  document.getElementById('progressCount').textContent = done + ' / ' + items.length + ' completed';
}
(function() {
  var data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  document.querySelectorAll('.check-item').forEach(function(item) {
    if (data[item.dataset.key]) item.classList.add('checked');
  });
  updateProgress();
})();
```

```css
.checklist-header { display: flex; align-items: center; gap: 0.85rem; margin-bottom: 1rem; }
.progress { flex: 1; height: 6px; background: var(--surface-2); border-radius: 999px; overflow: hidden; }
.progress > div { height: 100%; background: var(--primary); width: 0; transition: width 0.2s; }
.check-item {
  display: flex; align-items: center; gap: 0.7rem;
  padding: 0.45rem 0; cursor: pointer; user-select: none;
  font-size: 0.88rem; color: var(--text); transition: color 0.15s;
}
.check-item.checked { color: var(--muted-fg); text-decoration: line-through; }
.check-box {
  width: 18px; height: 18px; border-radius: 4px; flex-shrink: 0;
  border: 1.5px solid var(--border); display: flex;
  align-items: center; justify-content: center;
  background: var(--surface);
}
.check-item.checked .check-box {
  background: var(--primary); border-color: var(--primary);
}
.check-item.checked .check-box::after {
  content: '\2713'; color: var(--primary-on); font-size: 0.72rem; font-weight: 700;
}
```

---

## Flow diagram (Flow section of `index.html`)

The Flow section embeds the SVG + flows list + steps panel inside the in-page section (no full-viewport page anymore).

```css
.flow-wrap {
  display: grid; grid-template-columns: 1fr 320px;
  gap: 1rem; min-height: 520px;
  border: 1px solid var(--border); border-radius: 12px;
  background: var(--surface); overflow: hidden;
}
.flow-canvas-wrap { overflow: auto; padding: 1rem 1.25rem; }
.flow-legend { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 0.75rem; }
.flow-legend-item {
  display: flex; align-items: center; gap: 0.35rem;
  font-size: 0.72rem; color: var(--muted); text-transform: capitalize;
}
.flow-legend-dot { width: 10px; height: 10px; border-radius: 3px; flex-shrink: 0; }

.flow-right {
  border-left: 1px solid var(--border);
  display: flex; flex-direction: column; overflow: hidden;
  background: var(--surface-2);
}
.flow-panel-head {
  padding: 0.6rem 1rem 0.45rem;
  font-size: 0.68rem; font-weight: 700; letter-spacing: 0.1em;
  text-transform: uppercase; color: var(--muted);
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.flow-list-wrap  { flex: 0 0 40%; overflow-y: auto; border-bottom: 1px solid var(--border); }
.flow-category {
  padding: 0.5rem 1rem 0.2rem;
  font-size: 0.66rem; color: var(--muted-fg);
  letter-spacing: 0.06em; text-transform: uppercase;
}
.flow-item {
  display: flex; flex-direction: column;
  padding: 0.5rem 1rem; cursor: pointer;
  border-left: 2px solid transparent;
  transition: all 0.15s; user-select: none;
}
.flow-item:hover  { background: var(--surface); }
.flow-item.active {
  background: rgba(var(--primary-rgb), 0.08);
  border-left-color: var(--primary);
}
.flow-item-label { font-size: 0.84rem; color: var(--text); font-weight: 500; }
.flow-item-desc  { font-size: 0.74rem; color: var(--muted); margin-top: 0.15rem; }
.flow-item.active .flow-item-label { color: var(--primary); }

.flow-steps-wrap { flex: 1; overflow-y: auto; }
.flow-steps-empty {
  padding: 2rem 1rem; font-size: 0.82rem;
  color: var(--muted); text-align: center;
}
.flow-step-entry {
  display: flex; gap: 0.7rem;
  padding: 0.7rem 1rem;
  border-bottom: 1px solid var(--border-soft);
}
.flow-step-badge {
  flex-shrink: 0; width: 22px; height: 22px; border-radius: 50%;
  background: rgba(var(--primary-rgb), 0.12);
  border: 1px solid rgba(var(--primary-rgb), 0.35);
  color: var(--primary); font-size: 0.68rem; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
  margin-top: 1px;
}
.flow-step-body  { min-width: 0; }
.flow-step-route {
  font-size: 0.8rem; font-weight: 600; color: var(--text);
  display: flex; align-items: center; gap: 0.3rem; flex-wrap: wrap;
  margin-bottom: 0.2rem;
}
.flow-step-arrow { color: var(--primary); font-size: 0.75rem; }
.flow-step-fn    {
  font-family: 'JetBrains Mono', monospace; font-size: 0.74rem;
  color: var(--blue); margin-bottom: 0.2rem;
}
.flow-step-desc  { font-size: 0.76rem; color: var(--muted); margin-bottom: 0.3rem; }
.flow-step-file  {
  font-family: 'JetBrains Mono', monospace; font-size: 0.67rem;
  color: var(--muted-fg); background: var(--code-bg);
  padding: 0.15rem 0.4rem; border-radius: 4px;
  display: inline-block; word-break: break-all;
}

@media (max-width: 800px) {
  .flow-wrap { grid-template-columns: 1fr; min-height: 0; }
  .flow-right { border-left: none; border-top: 1px solid var(--border); }
  .flow-list-wrap { flex: 0 0 auto; max-height: 220px; }
}
```

**SVG node + edge rendering (JS) — uses CSS vars so it inherits the active theme:**

```javascript
const COL_GAP  = 200, ROW_GAP = 130, PAD_X = 28, PAD_Y = 52, HEADER_H = 32;
const NODE_W   = 160, NODE_H = 64;

const TYPE_COLOR = {
  frontend: 'var(--primary)', backend: 'var(--blue)',
  database: 'var(--purple)',  service: 'var(--green)',
  external: 'var(--muted)'
};

function pkgX(p)  { return PAD_X + p.col * COL_GAP; }
function pkgY(p)  { return PAD_Y + HEADER_H + (p.row ?? 0) * ROW_GAP; }
function pkgCX(p) { return pkgX(p) + NODE_W / 2; }
function pkgCY(p) { return pkgY(p) + NODE_H / 2; }

function renderGraph(data) {
  const svg = document.getElementById('flowCanvas');
  const ns  = 'http://www.w3.org/2000/svg';
  svg.innerHTML = '';

  const maxCol = Math.max(...data.packages.map(p => p.col));
  const maxRow = Math.max(...data.packages.map(p => p.row ?? 0));
  const W = PAD_X * 2 + maxCol * COL_GAP + NODE_W;
  const H = PAD_Y + HEADER_H + maxRow * ROW_GAP + NODE_H + 40;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('width', W); svg.setAttribute('height', H);

  const defs = document.createElementNS(ns, 'defs');
  defs.innerHTML = `
    <marker id="arr-dim" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L0,6 L8,3 z" fill="var(--border)"/>
    </marker>
    <marker id="arr-on" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
      <path d="M0,0 L0,6 L8,3 z" fill="var(--primary)"/>
    </marker>`;
  svg.appendChild(defs);

  (data.columns || []).forEach(col => {
    const x = PAD_X + col.index * COL_GAP;
    const t = document.createElementNS(ns, 'text');
    t.setAttribute('x', x + NODE_W / 2);
    t.setAttribute('y', PAD_Y + 14);
    t.setAttribute('text-anchor', 'middle');
    t.setAttribute('font-family', 'Inter,sans-serif');
    t.setAttribute('font-size', '9');
    t.setAttribute('font-weight', '700');
    t.setAttribute('letter-spacing', '0.1em');
    t.setAttribute('fill', 'var(--muted-fg)');
    t.textContent = col.label.toUpperCase();
    svg.appendChild(t);
  });

  const edgeLayer = document.createElementNS(ns, 'g'); edgeLayer.id = 'edge-layer'; svg.appendChild(edgeLayer);
  const nodeLayer = document.createElementNS(ns, 'g'); nodeLayer.id = 'node-layer'; svg.appendChild(nodeLayer);

  window._pkgMap = Object.fromEntries(data.packages.map(p => [p.id, p]));
  data.packages.forEach(pkg => {
    const x = pkgX(pkg), y = pkgY(pkg);
    const color = TYPE_COLOR[pkg.type] || 'var(--muted)';
    const g = document.createElementNS(ns, 'g');
    g.id = 'node-' + pkg.id;
    g.innerHTML = `
      <rect id="rect-${pkg.id}" x="${x}" y="${y}" width="${NODE_W}" height="${NODE_H}" rx="8"
        fill="var(--surface)" stroke="var(--border)" stroke-width="1.5" opacity="0.55"/>
      <text id="lbl-${pkg.id}" x="${x + NODE_W/2}" y="${y + 23}"
        text-anchor="middle" font-family="Inter,sans-serif"
        font-size="12" font-weight="700" fill="${color}" opacity="0.5">${pkg.label}</text>
      <text x="${x + NODE_W/2}" y="${y + 40}"
        text-anchor="middle" font-family="Inter,sans-serif"
        font-size="10" fill="var(--muted-fg)">${pkg.description}</text>`;
    nodeLayer.appendChild(g);
  });

  const legendEl = document.getElementById('flowLegend');
  if (legendEl) {
    const seen = new Set();
    legendEl.innerHTML = '';
    data.packages.forEach(pkg => {
      if (seen.has(pkg.type)) return;
      seen.add(pkg.type);
      const item = document.createElement('div');
      item.className = 'flow-legend-item';
      item.innerHTML = `<span class="flow-legend-dot" style="background:${TYPE_COLOR[pkg.type] || 'var(--muted)'}"></span>${pkg.type}`;
      legendEl.appendChild(item);
    });
  }

  window._flowData = data;
}

function selectFlow(flowId) {
  const data = window._flowData;
  const flow = data.flows.find(f => f.id === flowId); if (!flow) return;

  document.querySelectorAll('.flow-item').forEach(el => el.classList.toggle('active', el.dataset.flow === flowId));

  data.packages.forEach(pkg => {
    const rect  = document.getElementById('rect-' + pkg.id);
    const label = document.getElementById('lbl-'  + pkg.id);
    if (rect)  { rect.setAttribute('stroke', 'var(--border)'); rect.setAttribute('opacity', '0.4'); rect.removeAttribute('filter'); }
    if (label) label.setAttribute('opacity', '0.35');
  });

  const edgeLayer = document.getElementById('edge-layer'); edgeLayer.innerHTML = '';
  const ns = 'http://www.w3.org/2000/svg';

  flow.steps.forEach(step => {
    const from = window._pkgMap[step.from], to = window._pkgMap[step.to]; if (!from || !to) return;
    const fx = pkgCX(from), fy = pkgCY(from), tx = pkgCX(to), ty = pkgCY(to);
    const cpx = (fx + tx) / 2, cpy = Math.min(fy, ty) - 40;
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', `M${fx},${fy} Q${cpx},${cpy} ${tx},${ty}`);
    path.setAttribute('fill', 'none'); path.setAttribute('stroke', 'var(--border)');
    path.setAttribute('stroke-width', '1'); path.setAttribute('marker-end', 'url(#arr-dim)');
    edgeLayer.appendChild(path);
  });

  flow.steps.forEach(step => {
    const from = window._pkgMap[step.from], to = window._pkgMap[step.to]; if (!from || !to) return;
    const fx = pkgCX(from), fy = pkgCY(from), tx = pkgCX(to), ty = pkgCY(to);
    const cpx = (fx + tx) / 2, cpy = Math.min(fy, ty) - 40;
    const mx  = (fx + tx + cpx) / 3, my = (fy + ty + cpy) / 3;
    const g = document.createElementNS(ns, 'g');
    g.innerHTML = `
      <path d="M${fx},${fy} Q${cpx},${cpy} ${tx},${ty}"
        fill="none" stroke="var(--primary)" stroke-width="2"
        marker-end="url(#arr-on)" opacity="0.9"/>
      <circle cx="${mx}" cy="${my}" r="11"
        fill="var(--surface)" stroke="var(--primary)" stroke-width="1.5"/>
      <text x="${mx}" y="${my + 4}" text-anchor="middle"
        font-family="Inter,sans-serif" font-size="9" font-weight="700"
        fill="var(--primary)">${step.order}</text>`;
    edgeLayer.appendChild(g);
  });

  const usedIds = new Set(flow.steps.flatMap(s => [s.from, s.to]));
  usedIds.forEach(id => {
    const pkg   = window._pkgMap[id];
    const rect  = document.getElementById('rect-' + id);
    const label = document.getElementById('lbl-'  + id);
    if (rect) {
      rect.setAttribute('stroke', TYPE_COLOR[pkg?.type] || 'var(--muted)');
      rect.setAttribute('stroke-width', '2'); rect.setAttribute('opacity', '1');
    }
    if (label) label.setAttribute('opacity', '1');
  });

  const stepsWrap = document.getElementById('flowSteps');
  stepsWrap.innerHTML = '';
  flow.steps.forEach(step => {
    const from = window._pkgMap[step.from], to = window._pkgMap[step.to];
    const entry = document.createElement('div');
    entry.className = 'flow-step-entry';
    entry.innerHTML = `
      <div class="flow-step-badge">${step.order}</div>
      <div class="flow-step-body">
        <div class="flow-step-route">
          <span>${from?.label ?? step.from}</span>
          <span class="flow-step-arrow">→</span>
          <span>${to?.label ?? step.to}</span>
        </div>
        ${step.fn          ? `<div class="flow-step-fn">${step.fn}</div>`          : ''}
        ${step.description ? `<div class="flow-step-desc">${step.description}</div>` : ''}
        ${step.file        ? `<div class="flow-step-file">${step.file}</div>`       : ''}
      </div>`;
    stepsWrap.appendChild(entry);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const dataEl = document.getElementById('flow-data');
  if (!dataEl) return;
  const data = JSON.parse(dataEl.textContent);
  renderGraph(data);

  const listWrap = document.getElementById('flowList');
  const cats = [...new Set(data.flows.map(f => f.category || 'General'))];
  cats.forEach(cat => {
    const catEl = document.createElement('div');
    catEl.className = 'flow-category';
    catEl.textContent = cat;
    listWrap.appendChild(catEl);
    data.flows.filter(f => (f.category || 'General') === cat).forEach(flow => {
      const el = document.createElement('div');
      el.className = 'flow-item';
      el.dataset.flow = flow.id;
      el.innerHTML = `
        <span class="flow-item-label">${flow.label}</span>
        ${flow.description ? `<span class="flow-item-desc">${flow.description}</span>` : ''}`;
      el.onclick = () => selectFlow(flow.id);
      listWrap.appendChild(el);
    });
  });
  if (data.flows.length > 0) selectFlow(data.flows[0].id);
});
```

**Skeleton inside the Flow section of `index.html`:**

```html
<section id="flow">
  <h2 class="section-title">Flow</h2>
  <p class="section-desc">Click a flow to see how packages and files interact step-by-step.</p>
  <div class="flow-wrap">
    <div class="flow-canvas-wrap">
      <div id="flowLegend" class="flow-legend"></div>
      <svg id="flowCanvas" style="display:block;"></svg>
    </div>
    <div class="flow-right">
      <div class="flow-panel-head">Flows</div>
      <div class="flow-list-wrap" id="flowList"></div>
      <div class="flow-panel-head">Steps</div>
      <div class="flow-steps-wrap" id="flowSteps">
        <div class="flow-steps-empty">Select a flow →</div>
      </div>
    </div>
  </div>
  <script type="application/json" id="flow-data">{ /* per-project data */ }</script>
</section>
```

**JSON schema reference:** `columns[].index`, `columns[].label`, `packages[].col`, `packages[].row?`, `steps[].fn?`, `steps[].description?`, `steps[].file?` — same as before.

---

## Code wiki (used by `docs/code-wiki.html`)

```html
<header class="topnav">
  <div class="topnav-brand">Code Wiki — ProjectName</div>
  <a class="tab" href="./index.html">← Back to docs</a>
  <button class="theme-toggle" style="margin-left:auto" onclick="toggleTheme()">…</button>
</header>
<main class="wiki">
  <aside class="wiki-tree" id="wikiTree"></aside>
  <section class="wiki-detail" id="wikiDetail">
    <div class="wiki-empty">Select a file →</div>
  </section>
</main>
<script type="application/json" id="wiki-data">{ "files": [ /* per-project notes */ ] }</script>
```

```css
.wiki {
  display: grid; grid-template-columns: 260px 1fr;
  min-height: calc(100vh - 56px);
}
.wiki-tree {
  border-right: 1px solid var(--border);
  background: var(--surface);
  overflow-y: auto; padding: 1rem 0.5rem;
  font-family: 'JetBrains Mono', monospace; font-size: 0.82rem;
}
.wiki-tree .wiki-dir {
  padding: 0.2rem 0.5rem; color: var(--muted-fg);
  text-transform: lowercase; letter-spacing: 0;
  font-weight: 600; margin-top: 0.4rem;
}
.wiki-tree .wiki-file {
  display: block; padding: 0.25rem 0.5rem 0.25rem 1.2rem;
  border-radius: 5px; color: var(--text);
  cursor: pointer; transition: background 0.12s, color 0.12s;
}
.wiki-tree .wiki-file:hover  { background: var(--surface-2); }
.wiki-tree .wiki-file.active {
  background: rgba(var(--primary-rgb), 0.10);
  color: var(--primary);
}
.wiki-detail { padding: 2rem 2rem; max-width: 920px; }
.wiki-empty  { color: var(--muted); padding: 2rem 0; }
.wiki-path   {
  font-family: 'JetBrains Mono', monospace; font-size: 0.85rem;
  background: var(--code-bg); border: 1px solid var(--border);
  padding: 0.35rem 0.65rem; border-radius: 6px; display: inline-block;
  color: var(--text);
}
.wiki-purpose { font-size: 1.05rem; color: var(--text); margin: 1rem 0 1.5rem; }
.wiki-h {
  font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em;
  color: var(--muted); margin: 1.25rem 0 0.5rem;
}
.wiki-exports { display: grid; gap: 0.45rem; }
.wiki-export {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 8px; padding: 0.55rem 0.8rem;
}
.wiki-export-name { font-family: 'JetBrains Mono', monospace; font-weight: 700; color: var(--blue); }
.wiki-export-sig  { font-family: 'JetBrains Mono', monospace; font-size: 0.78rem; color: var(--muted); margin-left: 0.4rem; }
.wiki-chips { display: flex; flex-wrap: wrap; gap: 0.4rem; }
.wiki-chip {
  font-family: 'JetBrains Mono', monospace; font-size: 0.74rem;
  background: var(--surface-2); border: 1px solid var(--border);
  padding: 0.18rem 0.5rem; border-radius: 5px; color: var(--muted);
  text-decoration: none;
}
.wiki-chip.clickable { cursor: pointer; color: var(--text); }
.wiki-chip.clickable:hover { border-color: var(--primary); color: var(--primary); }
.wiki-notes {
  background: rgba(var(--primary-rgb), 0.06);
  border: 1px solid rgba(var(--primary-rgb), 0.25);
  border-radius: 8px; padding: 0.7rem 0.9rem;
  font-size: 0.88rem; color: var(--text);
}

@media (max-width: 800px) {
  .wiki { grid-template-columns: 1fr; }
  .wiki-tree {
    border-right: none; border-bottom: 1px solid var(--border);
    max-height: 220px;
  }
  .wiki-detail { padding: 1.25rem 1rem; }
}
```

```javascript
(function(){
  var data = JSON.parse(document.getElementById('wiki-data').textContent);
  var fileMap = Object.fromEntries(data.files.map(f => [f.path, f]));
  var treeEl   = document.getElementById('wikiTree');
  var detailEl = document.getElementById('wikiDetail');

  // Group files by top-level directory
  var groups = {};
  data.files.forEach(f => {
    var dir = f.path.includes('/') ? f.path.split('/').slice(0, -1).join('/') : '(root)';
    (groups[dir] = groups[dir] || []).push(f);
  });
  Object.keys(groups).sort().forEach(dir => {
    var dirEl = document.createElement('div');
    dirEl.className = 'wiki-dir';
    dirEl.textContent = dir;
    treeEl.appendChild(dirEl);
    groups[dir].sort((a,b) => a.path.localeCompare(b.path)).forEach(f => {
      var el = document.createElement('a');
      el.className = 'wiki-file';
      el.dataset.path = f.path;
      el.textContent = f.path.split('/').pop();
      el.onclick = (e) => { e.preventDefault(); selectFile(f.path); };
      treeEl.appendChild(el);
    });
  });

  function selectFile(path) {
    var f = fileMap[path]; if (!f) return;
    document.querySelectorAll('.wiki-file').forEach(el => el.classList.toggle('active', el.dataset.path === path));
    var depChips = (f.dependsOn || []).map(d => `<span class="wiki-chip">${d}</span>`).join('');
    var callChips = (f.calledBy || []).map(c => {
      var cls = fileMap[c] ? 'wiki-chip clickable' : 'wiki-chip';
      return `<span class="${cls}" data-target="${c}">${c}</span>`;
    }).join('');
    detailEl.innerHTML = `
      <div class="wiki-path">${f.path}</div>
      <div class="wiki-purpose">${f.purpose || ''}</div>
      ${(f.exports || []).length ? `
        <div class="wiki-h">Exports</div>
        <div class="wiki-exports">${f.exports.map(e =>
          `<div class="wiki-export">
            <span class="wiki-export-name">${e.name}</span>${e.signature ? `<span class="wiki-export-sig">${e.signature}</span>` : ''}
          </div>`).join('')}</div>` : ''}
      ${depChips  ? `<div class="wiki-h">Depends on</div><div class="wiki-chips">${depChips}</div>` : ''}
      ${callChips ? `<div class="wiki-h">Called by</div><div class="wiki-chips">${callChips}</div>` : ''}
      ${f.notes   ? `<div class="wiki-h">Notes</div><div class="wiki-notes">${f.notes}</div>` : ''}
    `;
    detailEl.querySelectorAll('.wiki-chip.clickable').forEach(c => {
      c.onclick = () => selectFile(c.dataset.target);
    });
    history.replaceState(null, '', '#' + encodeURIComponent(path));
  }

  // Open initial file from hash or first file
  var initial = decodeURIComponent((location.hash || '').slice(1)) || (data.files[0] && data.files[0].path);
  if (initial) selectFile(initial);
})();
```

---

# Part 3: Markdown Templates

Use these as structural guides when generating the 3 markdown files. Replace `[placeholders]` with actual project data from the discovery phase. **Skip any section that doesn't apply** — not every project has revenue, competitors, or a roadmap.

---

## strategy.md template

```markdown
# Strategy & Feature Guide — [Project Name]

## Vision

**"[Positioning tagline]"** — [2-3 sentences about what makes this project unique and why it exists.]

---

## Competitive Landscape

| Competitor | Key Feature | Weakness |
|-----------|------------|----------|
| [Name] | [What they offer] | [Gap this project fills] |

> Skip this section if the project has no known competitors.

---

## Revenue Streams

### Stream 1: [Method] ($X-Y/mo)
- **What:** [Description]
- **Where it shows:** [UI locations]
- **Database fields:** [relevant columns]

> Skip if no monetization.

---

## Feature Map

### Core Public Features

#### 1. [Feature Name]
- **Route:** `/path`
- **Features:** [bullet list]

### Admin Features

#### N. [Feature Name]
- **Route:** `/admin/path`

### SEO & Infrastructure

#### N. [Feature Name]
- **Route/File:** [path]
- **Purpose:** [what it does]

---

## Database Schema ([N] Tables)

| Table | Purpose |
|-------|---------|
| `table_name` | [description] |

### Key Columns on `[main_table]`
| Column | Type | Purpose |
|--------|------|---------|

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Name + version] |

---

## Roadmap

| Timeline | Milestones | Outcome |
|----------|-----------|---------|

> Skip if no roadmap exists.

---

## File Structure

```
src/
├── [dir]/
│   └── [file]      # [description]
```
```

---

## setup.md template

```markdown
# Site Configuration Guide — [Project Name]

## 1. [First Service] Setup
[Step-by-step instructions]

---

## 2. [Second Service] Setup
...

---

## 3. Environment Variables

```bash
cp .env.local.example .env.local
```

| Variable | Description | Where to Find |
|----------|-------------|---------------|
| `VAR_NAME` | [purpose] | [location] |

---

## 4. Seed Data (optional)

```sql
INSERT INTO table (columns) VALUES (values);
```

---

## 5. Deployment

### Deploy to [Platform]
1. [step]

---

## Schema Reference

| Table | Purpose | Access |
|-------|---------|--------|

---

## Checklist

- [ ] [Service] configured
- [ ] Database schema created
- [ ] Auth provider set up
- [ ] Environment variables set
- [ ] Dev server runs
- [ ] Deployed
```

---

## README.md template

```markdown
# [Project Name]

[One-line project description.]

## Stack

- **Framework:** [Name + version]
- **Styling:** [CSS framework]
- **Database:** [Name]
- **Auth:** [Method]
- **Deployment:** [Platform]

## Features

### Public
- **[Feature]** — [description]

### Admin
- **[Feature]** — [description]

## Quick Start

```bash
[install]
[env setup]
[dev]
```

## Setup Guide

See **[setup.md](./setup.md)**.

## Strategy & Features

See **[strategy.md](./strategy.md)**.

## Database

| Table | Purpose |
|-------|---------|

## Project Structure

```
[tree]
```

## Scripts

```bash
[script] # [description]
```
```

---

## Adaptation Notes

1. **Skip sections** that don't apply — not every project has revenue, competitors, or a roadmap.
2. **Add sections** for project-specific needs — Docker, CI/CD, testing.
3. **Use actual data** from the codebase discovery — never fabricate.
4. **Match naming conventions** — if the project uses `pages/`, reflect that.
5. **Include all dependencies** from package.json/requirements.txt — missing deps are the most common doc complaint.
