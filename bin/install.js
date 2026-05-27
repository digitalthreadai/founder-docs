#!/usr/bin/env node
/**
 * founder-docs installer
 *
 * Copies the skill (SKILL.md, references/, LICENSE, README.md) into
 * the user's Claude Code skills directory:
 *
 *   ~/.claude/skills/founder-docs/
 *
 * Cross-platform via Node's os.homedir() — works on macOS, Linux,
 * and Windows (resolves to C:\Users\<user>\.claude\skills\... there).
 *
 * Usage:
 *   npx github:digitalthreadai/founder-docs              # install (warns if exists)
 *   npx github:digitalthreadai/founder-docs --force      # overwrite existing
 *   npx github:digitalthreadai/founder-docs --help       # this message
 *
 * Zero npm dependencies. Node 18+ required (for stable fs.cp).
 */

import { cp, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);
const REPO_ROOT  = resolve(__dirname, '..');
const SKILL_NAME = 'founder-docs';
const TARGET     = join(homedir(), '.claude', 'skills', SKILL_NAME);

// Files copied into the user's skills dir. Deliberately excludes
// bin/, package.json, .git*, CHANGELOG.md, index.html, logo.svg,
// favicon.svg — those are the source repo, not the skill itself.
const INSTALL_INCLUDES = ['SKILL.md', 'references', 'LICENSE', 'README.md'];

// ── ANSI helpers (no external dep) ──────────────────────────────
const ANSI = {
  reset: '\x1b[0m',
  dim:   '\x1b[2m',
  bold:  '\x1b[1m',
  red:   '\x1b[31m',
  green: '\x1b[32m',
  amber: '\x1b[33m',
  cyan:  '\x1b[36m',
};
const useColor = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (color, s) => (useColor ? `${ANSI[color]}${s}${ANSI.reset}` : s);

function printHelp() {
  console.log(`
${paint('bold', 'founder-docs')} — install the Claude Code skill

${paint('bold', 'Usage')}
  npx github:digitalthreadai/founder-docs [options]

${paint('bold', 'Options')}
  --force, -f    Overwrite an existing install
  --help,  -h    Show this message

${paint('bold', 'What it does')}
  Copies SKILL.md, references/, LICENSE, README.md into:
    ${paint('cyan', TARGET)}

  Then restart Claude Code and run ${paint('cyan', 'use founder-docs')}
  from any project.
`);
}

async function main() {
  const args  = process.argv.slice(2);
  if (args.includes('--help') || args.includes('-h')) {
    printHelp();
    return;
  }
  const force = args.includes('--force') || args.includes('-f');

  console.log(paint('bold', '\n  founder-docs installer\n'));
  console.log(`  target: ${paint('cyan', TARGET)}\n`);

  // Refuse to overwrite an existing install unless --force is given.
  if (existsSync(TARGET)) {
    if (!force) {
      console.log(paint('amber', '  ⚠ destination already exists'));
      console.log('  re-run with ' + paint('bold', '--force') + ' to overwrite:');
      console.log(paint('dim', '    npx github:digitalthreadai/founder-docs --force\n'));
      process.exit(1);
    }
    console.log(paint('dim', '  --force given, overwriting…\n'));
  }

  // Ensure ~/.claude/skills/ exists, then the skill dir itself.
  await mkdir(dirname(TARGET), { recursive: true });
  await mkdir(TARGET,           { recursive: true });

  // Verify every expected source exists before copying anything —
  // surfaces packaging mistakes loudly rather than installing a partial
  // skill.
  for (const name of INSTALL_INCLUDES) {
    if (!existsSync(join(REPO_ROOT, name))) {
      console.error(paint('red', `  ✗ missing ${name} in repo root — installer cannot proceed`));
      console.error(paint('dim', `    looked in: ${REPO_ROOT}\n`));
      process.exit(1);
    }
  }

  // Copy.
  for (const name of INSTALL_INCLUDES) {
    const src  = join(REPO_ROOT, name);
    const dest = join(TARGET,    name);
    await cp(src, dest, { recursive: true, force: true });
    console.log(paint('green', '  ✔') + `  ${name}`);
  }

  console.log(`\n  ${paint('green', '✔')} installed to ${paint('cyan', TARGET)}`);
  console.log(`\n  ${paint('bold', 'Next steps:')}`);
  console.log('    1. Restart Claude Code');
  console.log(`    2. From any project, run: ${paint('cyan', 'use founder-docs')}\n`);
}

main().catch((err) => {
  console.error(paint('red', `\n  ✗ install failed: ${err.message}\n`));
  if (process.env.DEBUG) console.error(paint('dim', err.stack));
  process.exit(1);
});
