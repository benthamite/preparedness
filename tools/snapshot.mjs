#!/usr/bin/env node
// Guard for changes meant to leave the results alone (speed-ups, tidying):
// save the full output of the engine for the test households, change the
// code, then check that the output is the same.
// Usage: node tools/snapshot.mjs save|check [FILE]
//
// The file lives in cache/ (not committed): it is a reference for one piece
// of work, taken just before it, and is stale as soon as the model changes
// on purpose.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { rank, robustness, defaultSettings } from '../src/model.mjs';
import { PROFILES, settingsOf } from './profiles.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [mode, fileArg] = process.argv.slice(2);
const file = fileArg || join(root, 'cache', 'snapshot.json');
const data = JSON.parse(readFileSync(join(root, 'data', 'model.json'), 'utf8'));

// The robustness pass replays a ranking under sampled parameters; a few
// samples for a few households exercise that path too.
const ROBUST = ['US apartment, two adults', 'US apartment, two adults valued impartially, full automation in 2035', 'Buenos Aires apartment, two adults'];

function run() {
  const out = {};
  let ms = 0;
  for (const [name, patch] of Object.entries(PROFILES)) {
    const s = settingsOf(data, patch);
    const t0 = performance.now();
    const r = rank(data, s);
    ms += performance.now() - t0;
    out[name] = { rank: r };
    if (ROBUST.includes(name)) out[name].robust = robustness(data, s, r.entries, { samples: 3, seed: 5, raw: true });
  }
  return { out, ms };
}

// Equal up to rounding in the last few digits: a change that reorders
// arithmetic may move the 15th significant figure, nothing more.
const TOL = 1e-9;
function diff(a, b, path, found) {
  if (found.length >= 20) return;
  if (typeof a === 'number' && typeof b === 'number') {
    if (a === b || (Number.isNaN(a) && Number.isNaN(b))) return;
    if (Math.abs(a - b) <= TOL * Math.max(Math.abs(a), Math.abs(b))) return;
    found.push(`${path}: ${a} → ${b}`);
    return;
  }
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') {
    if (a !== b) found.push(`${path}: ${JSON.stringify(a)} → ${JSON.stringify(b)}`);
    return;
  }
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const k of keys) diff(a[k], b[k], `${path}.${k}`, found);
}

if (mode === 'save') {
  const { out, ms } = run();
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(out));
  console.log(`saved ${Object.keys(out).length} households to ${file} (ranking ${ms.toFixed(0)} ms in all)`);
} else if (mode === 'check') {
  const saved = JSON.parse(readFileSync(file, 'utf8'));
  const { out, ms } = run();
  const found = [];
  diff(saved, JSON.parse(JSON.stringify(out)), '', found);
  console.log(`ranking ${ms.toFixed(0)} ms in all`);
  if (found.length) {
    console.log(`DIFFERENT (first ${found.length}):\n` + found.join('\n'));
    process.exit(1);
  }
  console.log('same as the snapshot');
} else {
  console.error('usage: node tools/snapshot.mjs save|check [FILE]');
  process.exit(2);
}
