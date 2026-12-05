// Spelling and wording check for the text people see.
// The same file lives in House Rules (scripts/spelling.mjs, run by test/spelling.test.js)
// and the scorekeeper (scripts/spelling.mjs, run with `node scripts/spelling.mjs`).
// Keep the two copies identical so both apps read the same way.
//
// It reads every string in the given .js/.html/.json files (not comments or code) and flags:
// - British spellings (the apps use American English: color, gray, favorite, practice...)
// - common misspellings
// - a doubled word ("the the")
// - a space before a comma or full stop
// - "1 points" and the like
// Strings without a space are skipped: they are ids, keys and class names, not text.

import { readFileSync } from 'node:fs';

// British -> American. Matched as whole words, any case.
export const BRITISH = {
  colour: 'color', colours: 'colors', coloured: 'colored', colourful: 'colorful',
  grey: 'gray', greyed: 'grayed', greys: 'grays',
  favourite: 'favorite', favourites: 'favorites', favour: 'favor', favours: 'favors',
  neighbour: 'neighbor', neighbours: 'neighbors',
  honour: 'honor', honours: 'honors', behaviour: 'behavior', humour: 'humor',
  centre: 'center', centres: 'centers', centred: 'centered', metre: 'meter', metres: 'meters', theatre: 'theater',
  practise: 'practice', practised: 'practiced', practising: 'practicing',
  organise: 'organize', organised: 'organized', realise: 'realize', realised: 'realized', recognise: 'recognize',
  apologise: 'apologize', memorise: 'memorize', minimise: 'minimize', maximise: 'maximize', customise: 'customize',
  analyse: 'analyze', analysed: 'analyzed', defence: 'defense', offence: 'offense', licence: 'license',
  labelled: 'labeled', travelled: 'traveled', travelling: 'traveling', levelled: 'leveled', modelling: 'modeling',
  catalogue: 'catalog', programme: 'program', cheque: 'check', tyre: 'tire', maths: 'math', mum: 'mom',
  whilst: 'while', amongst: 'among', learnt: 'learned', spelt: 'spelled', nark: 'narc',
};

// Common misspellings -> fix.
export const MISSPELLED = {
  teh: 'the', recieve: 'receive', recieved: 'received', seperate: 'separate', occured: 'occurred', untill: 'until',
  wich: 'which', thier: 'their', definately: 'definitely', accomodate: 'accommodate', begining: 'beginning',
  beleive: 'believe', calender: 'calendar', goverment: 'government', independant: 'independent',
  neccessary: 'necessary', occassion: 'occasion', tommorow: 'tomorrow', tommorrow: 'tomorrow', truely: 'truly',
  wierd: 'weird', alot: 'a lot', acheive: 'achieve', arguement: 'argument', comming: 'coming', existance: 'existence',
  finaly: 'finally', freind: 'friend', grammer: 'grammar', happend: 'happened', immediatly: 'immediately',
  noticable: 'noticeable', occurence: 'occurrence', paralel: 'parallel', posession: 'possession', prefered: 'preferred',
  recomend: 'recommend', refered: 'referred', remeber: 'remember', succesful: 'successful', suprise: 'surprise',
  togather: 'together', unfortunatly: 'unfortunately', wether: 'whether', writting: 'writing', youre: "you're",
  dont: "don't", cant: "can't", wont: "won't", doesnt: "doesn't", isnt: "isn't", didnt: "didn't", thats: "that's",
  loose: 'lose', looser: 'loser', loosing: 'losing', oponent: 'opponent', opponant: 'opponent', playes: 'plays',
  agian: 'again', allready: 'already', choosen: 'chosen', challange: 'challenge', challanges: 'challenges',
  begginer: 'beginner', beginer: 'beginner', reciept: 'receipt', liesure: 'leisure', rythm: 'rhythm',
};

const PLURALS = 'chips|players|cards|points|games|turns|rounds|wins|minutes|hours|days|tiles|seconds|tricks|pieces|moves|letters|words|pairs|times|tries';

// Text that is meant to look this way (search aliases for how people might type a game's name, and so on).
export const ALLOWED = [
  /\bcolour flood\b/i, /\bnoughts\b/i, /\bspite and malace\b/i, /\bteh\b.*rotten banana|TEH is a Rotten Banana/i,
  /\bloose cards\b/i, // gin rummy: cards not in a meld
  /\bcard\(s\)/i,
];

// Strings from JavaScript source: quotes and template text, not comments, regexes are rare enough to ignore.
export function jsStrings(src) {
  const out = [];
  let line = 1;
  const n = src.length;
  let i = 0;
  const push = (s, l) => out.push({ text: s, line: l });
  function template(start) { // after the opening backtick; returns index after the closing one
    let j = start, buf = '', l = line;
    while (j < n) {
      const c = src[j];
      if (c === '\n') line++;
      if (c === '\\') { buf += src.slice(j, j + 2); j += 2; continue; }
      if (c === '`') { push(buf, l); return j + 1; }
      if (c === '$' && src[j + 1] === '{') {
        buf += ' X ';
        let depth = 1; j += 2;
        while (j < n && depth) {
          const d = src[j];
          if (d === '\n') line++;
          if (d === "'" || d === '"') { const k = quoted(j, d); j = k; continue; }
          if (d === '`') { j = template(j + 1); continue; }
          if (d === '{') depth++; else if (d === '}') depth--;
          j++;
        }
        continue;
      }
      buf += c; j++;
    }
    return j;
  }
  function quoted(start, q) { // start is the opening quote; returns index after the closing one
    let k = start + 1;
    while (k < n && src[k] !== q && src[k] !== '\n') k += src[k] === '\\' ? 2 : 1;
    push(src.slice(start + 1, k), line);
    return k + 1;
  }
  while (i < n) {
    const c = src[i];
    if (c === '\n') { line++; i++; continue; }
    if (c === '/' && src[i + 1] === '/') { const j = src.indexOf('\n', i); i = j < 0 ? n : j; continue; }
    if (c === '/' && src[i + 1] === '*') {
      const j = src.indexOf('*/', i + 2); const end = j < 0 ? n : j + 2;
      line += (src.slice(i, end).match(/\n/g) || []).length; i = end; continue;
    }
    if (c === "'" || c === '"') { i = quoted(i, c); continue; }
    if (c === '`') { i = template(i + 1); continue; }
    i++;
  }
  return out;
}

function jsonStrings(src) {
  const out = [];
  const walk = (v) => {
    if (typeof v === 'string') out.push({ text: v, line: 0 });
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(JSON.parse(src));
  return out;
}

function htmlStrings(src) {
  const out = [];
  const lineAt = (idx) => src.slice(0, idx).split('\n').length;
  for (const m of src.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) {
    const base = lineAt(m.index + m[0].indexOf(m[1])) - 1;
    for (const s of jsStrings(m[1])) out.push({ text: s.text, line: base + s.line });
  }
  const body = src.replace(/<script[^>]*>[\s\S]*?<\/script>|<style[^>]*>[\s\S]*?<\/style>/g, (x) => '\n'.repeat((x.match(/\n/g) || []).length));
  body.split('\n').forEach((text, k) => out.push({ text, line: k + 1 }));
  return out;
}

export function stringsOf(path) {
  const src = readFileSync(path, 'utf8');
  if (path.endsWith('.json')) return jsonStrings(src);
  if (path.endsWith('.html')) return htmlStrings(src);
  return jsStrings(src);
}

// Problems in one piece of text: [{ word, fix, why }].
export function checkText(raw) {
  if (!/\s/.test(raw.trim())) return [];
  const text = raw.replace(/<\/?(b|i|em|strong|span|a|code|kbd)\b[^>]*>/g, '').replace(/<[^>]*>/g, ' ').replace(/&[a-z]+;/g, ' ');
  if (ALLOWED.some((re) => re.test(text))) return [];
  const found = [];
  for (const m of text.matchAll(/[A-Za-z]+/g)) {
    const w = m[0], lw = w.toLowerCase();
    if (/[a-z][A-Z]/.test(w)) continue; // camelCase is code
    if (Object.hasOwn(BRITISH, lw)) found.push({ word: w, fix: BRITISH[lw], why: 'British spelling' });
    else if (Object.hasOwn(MISSPELLED, lw) && !(lw === 'loose' && /\bloose (end|change)/i.test(text))) found.push({ word: w, fix: MISSPELLED[lw], why: 'misspelled' });
  }
  for (const m of text.matchAll(/\b([A-Za-z]{2,}) \1\b/gi)) {
    if (m[1] !== 'X' && !/^(ha|no|go|bye|knock|round|tap|that|had|is)$/i.test(m[1])) found.push({ word: m[0], fix: m[1], why: 'doubled word' });
  }
  for (const m of text.matchAll(/[a-z] +[,.](?=\s|$)/g)) found.push({ word: m[0], fix: m[0].replace(/ +/, ''), why: 'space before punctuation' });
  for (const m of text.matchAll(new RegExp(`(?<![\\d.,−-])\\b1 (${PLURALS})\\b`, 'g'))) found.push({ word: m[0], fix: m[0].replace(/s$/, ''), why: 'plural after 1' });
  return found;
}

export function checkFiles(paths) {
  const problems = [];
  for (const path of paths) {
    for (const s of stringsOf(path)) {
      for (const p of checkText(s.text)) problems.push({ path, line: s.line, ...p, text: s.text.trim().slice(0, 120) });
    }
  }
  return problems;
}

// CLI: node scripts/spelling.mjs [files...]  (default: the app's own files)
if (import.meta.url === `file://${process.argv[1]}`) {
  const { readdirSync, statSync, existsSync } = await import('node:fs');
  const { join } = await import('node:path');
  const walk = (dir) => readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (/node_modules|\/words$|dictionary|fonts|icons/.test(p)) return [];
    return statSync(p).isDirectory() ? walk(p) : /\.(js|html|json)$/.test(f) && !/manifest|package/.test(f) ? [p] : [];
  });
  const files = process.argv.length > 2 ? process.argv.slice(2)
    : existsSync('server') ? [...walk('public'), ...walk('server')] : readdirSync('.').filter((f) => /\.(js|html)$/.test(f) && f !== 'sw.js');
  const problems = checkFiles(files);
  for (const p of problems) console.log(`${p.path}:${p.line}: ${p.why}: "${p.word}" -> "${p.fix}"   ${p.text}`);
  console.log(problems.length ? `${problems.length} to fix` : 'Spelling OK');
  process.exitCode = problems.length ? 1 : 0;
}
