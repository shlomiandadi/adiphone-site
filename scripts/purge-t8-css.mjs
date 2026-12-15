// Removes rules from app/t8/t8.css whose t8- classes are not used anywhere in the app.
// t8.css is generated from the 8.1 design files and contains CSS for every prototype page;
// the site uses a subset. Run after regenerating t8.css:  node scripts/purge-t8-css.mjs
// Keeps a rule when every t8-* class in (one of) its selectors appears as a token in the source.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'app/t8/t8.full.css'); // full generated design CSS (not imported)
const CSS = path.join(ROOT, 'app/t8/t8.css');
const SRC_DIRS = ['app', 'lib'];

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === 'node_modules' || e.name.startsWith('.')) continue;
      walk(p, out);
    } else if (/\.(tsx?|jsx?|mjs)$/.test(e.name)) out.push(p);
  }
  return out;
}

// every word-ish token in the source; t('a b') emits t8-a / t8-b, Motion uses 't8-x' literally
const tokens = new Set();
for (const f of SRC_DIRS.flatMap((d) => walk(path.join(ROOT, d)))) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/[A-Za-z0-9_-]+/g)) {
    tokens.add(m[0]);
    if (m[0].startsWith('t8-')) tokens.add(m[0].slice(3));
  }
}
// classes built from template strings
for (let i = 0; i < 10; i++) ['c', 'p', 'n'].forEach((k) => tokens.add(k + i));
const THEMES = fs.readFileSync(path.join(ROOT, 'app/components/hero3d/types.ts'), 'utf8').match(/'[a-z-]+'/g) || [];
THEMES.forEach((x) => tokens.add('th-' + x.slice(1, -1)));
// state classes set at runtime by Motion / the header (html + element states)
['js', 'in', 'on', 'open', 'scrolled', 'bar-on', 'mnav-on', 'mega-on', 'has-cur', 'lt', 'w2', 'hl', 'hold', 'sent', 'bad', 'big', 'act', 'show', 'done', 'v8'].forEach((x) =>
  tokens.add(x)
);

const used = (sel) => [...sel.matchAll(/\.t8-([A-Za-z0-9_-]+)/g)].every((m) => tokens.has(m[1]));

const css = fs.readFileSync(SRC, 'utf8');
let kept = 0;
let dropped = 0;

function processRules(text) {
  let res = '';
  let k = 0;
  while (k < text.length) {
    const open = text.indexOf('{', k);
    if (open < 0) {
      res += text.slice(k);
      break;
    }
    const head = text.slice(k, open);
    // find matching close inside text
    let depth = 0;
    let end = open;
    for (; end < text.length; end++) {
      if (text[end] === '{') depth++;
      else if (text[end] === '}') {
        depth--;
        if (depth === 0) break;
      }
    }
    const body = text.slice(open + 1, end);
    const h = head.trim();
    if (h.startsWith('@media') || h.startsWith('@supports')) {
      const inner = processRules(body);
      if (inner.trim()) res += `${h}{${inner}}`;
    } else if (h.startsWith('@')) {
      res += `${h}{${body}}`; // keyframes, font-face...
    } else {
      const sels = h.split(/,(?![^(]*\))/).map((x) => x.trim()).filter(Boolean);
      const keep = sels.filter(used);
      if (keep.length) {
        res += `${keep.join(',')}{${body}}`;
        kept++;
      } else dropped++;
    }
    k = end + 1;
  }
  return res;
}

const out = processRules(css.replace(/\/\*[\s\S]*?\*\//g, ''));
fs.writeFileSync(CSS, out);
console.log(`t8.css: ${css.length} -> ${out.length} bytes, rules kept ${kept}, dropped ${dropped}`);
