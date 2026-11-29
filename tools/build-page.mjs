#!/usr/bin/env node
// Build the page: engine, data, interface and styles in one HTML file, which
// the note embeds in an iframe, and beside it FILE.worker.js, the engine's
// thread. Both must be served from the same place.
// Usage: node tools/build-page.mjs [--data FILE] [--out FILE]

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
function option(name, fallback) {
  const i = argv.indexOf(name);
  return i < 0 ? fallback : argv[i + 1];
}
const dataFile = option('--data', join(root, 'data', 'model.json'));
const outFile = option('--out', join(root, 'dist', 'preparedness-list.html'));

// The page needs the numbers and the display text, not the provenance notes.
function slim(node) {
  if (Array.isArray(node)) return node.map(slim);
  if (node === null || typeof node !== 'object') return node;
  const out = {};
  for (const [k, v] of Object.entries(node)) {
    if (k === 'basis' || k === 'tag' || k === 'provenance') continue;
    out[k] = slim(v);
  }
  return out;
}

const data = slim(JSON.parse(readFileSync(dataFile, 'utf8')));
// The city list: name, region, country, district hazard ratings, and the
// coldest and warmest months' mean temperatures. Latitude, longitude and
// population are not needed by the page.
const cityFile = join(root, 'data', 'cities.json');
if (existsSync(cityFile) && data.places) {
  data.places.cities = JSON.parse(readFileSync(cityFile, 'utf8')).cities.map((c) => [c[0], c[1], c[2], c[6], c[7], c[8]]);
}
const engine = readFileSync(join(root, 'src', 'model.mjs'), 'utf8').replace(/^export /gm, '');
const ui = readFileSync(join(root, 'src', 'ui.js'), 'utf8');
// The engine's thread runs the engine and src/worker.js, from a file beside
// the page; the site's Content-Security-Policy header refuses a worker made
// from a blob: URL. The file's address carries a hash of its contents, so a
// browser never pairs a new page with an old cached copy.
const workerSrc = engine + '\n' + readFileSync(join(root, 'src', 'worker.js'), 'utf8');
const workerFile = outFile.replace(/\.html$/, '') + '.worker.js';
const workerUrl = `${basename(workerFile)}?v=${createHash('sha256').update(workerSrc).digest('hex').slice(0, 12)}`;
const css = readFileSync(join(root, 'src', 'ui.css'), 'utf8');
// "</script" inside the data would end the script element early.
const json = JSON.stringify(data).replace(/<\/(script)/gi, '<\\/$1');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
<title>Preparedness list</title>
<style>
${css}</style>
</head>
<body>
<div id="controls"></div>
<div class="summary" id="summary"></div>
<div class="export" id="export"><button type="button" id="copy-list">Copy the list as text</button><button type="button" id="download-list">Download it</button><button type="button" id="copy-link">Copy a link to these settings</button></div>
<div class="owned" id="owned"></div>
<div class="meta">Click an entry for details. Tick what you already have and the rest is re-ranked.</div>
<div class="table-wrap" id="output"></div>
<script type="module">
const DATA = ${json};
const WORKER_URL = ${JSON.stringify(workerUrl)};
${engine}
${ui}
</script>
</body>
</html>
`;
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, html);
writeFileSync(workerFile, workerSrc);
console.log(`${outFile}: ${(html.length / 1024).toFixed(0)} kB; ${basename(workerFile)}: ${(workerSrc.length / 1024).toFixed(0)} kB`);
