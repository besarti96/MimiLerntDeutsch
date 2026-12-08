/* =====================================================================
   Datenprüfung für alle Inhalte (wird von der App nicht geladen).
   Aufruf im Projektordner:  node tools/validate.js
   Prüft data.js, homework.js, words.js, spick.js auf typische Fehler
   und listet Kapitel-Wörter, die im Wörter-Training (words.js) fehlen,
   sowie neue Kapitel mit zu wenig Hör-Sätzen (🎧).
   ===================================================================== */
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..'), ctx = {};
vm.createContext(ctx);
vm.runInContext(['data.js', 'homework.js', 'words.js', 'spick.js'].map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n')
  + ';this.C = CHAPTERS; this.H = HOMEWORK; this.W = WORDS; this.S = SPICK;', ctx);

const bad = [], err = (where, msg) => bad.push(`✗ ${where}: ${msg}`);
const parts = ctx.H.flatMap(h => h.parts.map(p => ({...p, hw: h.id})));
const all = [...ctx.C, ...parts];
const ids = new Set();
[...all, ...ctx.W, ...ctx.H].forEach(c => { if (ids.has(c.id)) err(c.id, 'id doppelt'); ids.add(c.id); });

const slideCheck = (where, s) => {
  if (s.tr && s.table && (s.tr.length !== s.table.length || s.tr.some((r, i) => r.length > s.table[i].length))) err(where, `tr passt nicht zur Tabelle (${s.t})`);
};
all.forEach(c => {
  (c.lesson || []).forEach(s => slideCheck(c.id, s));
  if (c.hw && !c.book) err(c.id, 'Hausaufgaben-Teil ohne book:[sq, de]');
  if (c.from && !all.some(x => x.id === c.from)) err(c.id, `from:'${c.from}' gibt es nicht`);
  (c.items || []).forEach((q, k) => {
    const at = `${c.id} #${k} ${q.type}`;
    if (q.o && !q.o.includes(q.a)) err(at, `Antwort „${q.a}“ fehlt in den Optionen`);
    if (q.o && new Set(q.o).size !== q.o.length) err(at, 'Option doppelt');
    if ((q.type === 'gap' || q.type === 'letters') && !q.s.includes('___')) err(at, 'Satz ohne ___');
    if (q.type === 'match' && (new Set(q.pairs.map(p => p[0])).size !== q.pairs.length || new Set(q.pairs.map(p => p[1])).size !== q.pairs.length)) err(at, 'Paar-Seite doppelt');
    if (q.type === 'order' && q.parts && q.parts.join(' ') !== q.de) err(at, `parts ergeben nicht de: „${q.parts.join(' ')}“`);
    if (q.type === 'letters' && [...q.mix].sort().join('') !== [...q.a].sort().join('')) err(at, 'mix hat andere Buchstaben als a');
    if (q.type === 'sort' && q.items.some(i => !q.cats.includes(i[1]))) err(at, 'sort: Kategorie fehlt in cats');
    if (q.type === 'cloze' && !/\[\[/.test(q.text)) err(at, 'cloze ohne [[Lücke]]');
    if (q.read === true && !c.read) err(at, 'read:true, aber das Kapitel hat kein read');
    /* read:[1,3] = only these paragraphs of the chapter text (split at <br><br>) */
    const nPar = (c.read || '').split(/<br\s*\/?>\s*<br\s*\/?>/).length;
    if (Array.isArray(q.read) && (!c.read || !q.read.length || q.read.some(i => !Number.isInteger(i) || i < 0 || i >= nPar))) err(at, `read:[${q.read}] passt nicht, der Text hat ${c.read ? nPar : 0} Abschnitte (0–${nPar - 1})`);
  });
  /* without the book: a match/sort/reading question about a person of the text (<b>Mika:</b> …) must show the text (read) */
  const who = new Set([...(c.read || '').matchAll(/<b>([A-ZÄÖÜ][a-zäöüé]+)[^<]*?:\s*<\/b>/g)].map(m => m[1]));
  if (who.size) (c.items || []).forEach((q, k) => {
    if (q.read || !(q.type === 'match' || q.type === 'sort' || q.topic === 'lesen')) return;
    const words = new Set(JSON.stringify([q.q, q.s, q.o, q.pairs, q.items]).split(/[^A-Za-zÄÖÜäöüé]+/));
    const hit = [...who].filter(n => words.has(n));
    if (hit.length) err(`${c.id} #${k} ${q.type}`, `fragt nach ${hit.join(', ')} aus dem Lesetext, zeigt ihn aber nicht → read:[n] oder read:'kurzer Text'`);
  });
});
/* 🎧 hear: [gehörter Satz, richtige Bedeutung, falsch, falsch, …] — alle Antworten verschieden */
all.forEach(c => (c.hear || []).forEach((h, i) => {
  const at = `${c.id} hear ${i + 1}`;
  if (!Array.isArray(h) || h.length < 4 || h.some(x => typeof x !== 'string' || !x.trim())) err(at, 'hear braucht [Satz, richtig, falsch, falsch, …]');
  else if (new Set(h.slice(1)).size !== h.length - 1) err(at, `Antworten doppelt: ${h[0]}`);
}));
ctx.S.forEach(s => slideCheck('spick ' + s.id, s));
ctx.W.forEach(w => {
  /* optional last element: the date the word was added (shows E RE), e.g. ['der','Bus','autobusi','2026-10-30'] */
  const dated = (e, n) => e.length === n || (e.length === n + 1 && /^\d{4}-\d\d-\d\d/.test(e[n]));
  w.nouns.forEach(n => { if (!dated(n, 3) || !['der', 'die', 'das'].includes(n[0])) err(w.id, `Nomen falsch: ${n.join(',')}`); });
  w.words.forEach(x => { if (!dated(x, 2)) err(w.id, `Wort falsch: ${x.join(',')}`); });
});
/* Schweizer Schreibweise: ss statt ß (Mimi lebt in der Schweiz) */
['data.js', 'homework.js', 'words.js', 'spick.js'].forEach(f => {
  const n = (fs.readFileSync(path.join(root, f), 'utf8').match(/ß/g) || []).length;
  if (n) err(f, `${n}× „ß“: in der Schweiz schreibt man „ss“ (Strasse, heissen, gross)`);
});
/* Sprüche oben in app.js (PRAISE, LOVE, LOVE_RARE, CHEER, LEVELS): jeder Eintrag ein Text bzw. [Text] / [sq, de].
   Ein vergessenes Komma zwischen zwei […] ist gültiges JavaScript, macht aber einen leeren Eintrag (undefined). */
const appSrc = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
['PRAISE', 'LOVE', 'LOVE_RARE', 'CHEER', 'LEVELS'].forEach(n => {
  const i = appSrc.indexOf('const ' + n + ' = ');
  if (i < 0) return err('app.js', `${n} nicht gefunden`);
  let j = appSrc.indexOf('[', i), d = 0, k = j;
  for (; k < appSrc.length; k++) { if (appSrc[k] === '[') d++; else if (appSrc[k] === ']' && --d === 0) break; }
  let list;
  try { list = vm.runInNewContext('(' + appSrc.slice(j, k + 1) + ')'); } catch (e) { return err('app.js', `${n} ist kaputt: ${e.message}`); }
  list.forEach((x, m) => {
    const ok = Array.isArray(x) ? x.length && x.every(y => typeof y === 'string' && y.trim()) : typeof x === 'string' && x.trim();
    if (!ok) err('app.js', `${n}: Eintrag ${m + 1} ist leer oder kaputt (fehlt ein Komma?)`);
  });
});

/* Info: Kapitel-Wörter, die im Wörter-Training fehlen (nur Hinweis, kein Fehler) */
const have = new Set(ctx.W.flatMap(w => [...w.nouns.map(n => n[1].toLowerCase()), ...w.words.map(x => x[0].toLowerCase())]));
const recent = all.filter(c => c.added && Date.now() - Date.parse(c.added) < 14 * 864e5);
const miss = recent.flatMap(c => [...c.nouns.map(n => n[1]), ...c.words.map(w => w[0])].filter(x => !have.has(x.toLowerCase())).map(x => `${c.id}: ${x}`));

/* Info: 🎧 neue Kapitel brauchen Hör-Sätze: order-Aufgaben mit sq, kurz (wie okSent in app.js) */
const okSent = de => de.replace(/<[^>]+>/g, '').trim().length <= 64 && !/[\/…]| – |\d{3,}/.test(de);
const fresh = ctx.C.filter(c => !c.final && c.added && Date.now() - Date.parse(c.added) < 14 * 864e5);   /* homework parts take theirs from the Lektion */
const deaf = fresh.map(c => [c.id, (c.items || []).filter(q => q.type === 'order' && q.de && q.sq && okSent(q.de)).length, (c.hear || []).length]).filter(x => x[1] < 2 || x[2] < 3);

/* Info: 📖 neue lange Lesetexte (über 400 Zeichen): passen nicht ganz in den Lesekasten. Fragen zu einem Abschnitt → read:[n] */
const plain = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
const freshAll = all.filter(c => Date.now() - Date.parse(c.added || (ctx.H.find(h => h.id === c.hw) || {}).added || 0) < 14 * 864e5);
const longRead = freshAll.filter(c => c.read && plain(c.read).length > 400 && (c.items || []).some(q => q.read === true)).map(c => `${c.id}: ${(c.items || []).filter(q => q.read === true).length} Fragen mit read:true`);

console.log(`Kapitel ${ctx.C.length} · Hausaufgaben-Sets ${ctx.H.length} (${parts.length} Teile) · Wortthemen ${ctx.W.length} · Spickzettel ${ctx.S.length}`);
if (miss.length) console.log(`ℹ Wörter aus neuen Kapiteln (14 Tage), die in words.js fehlen:\n  ${miss.join('\n  ')}`);
if (deaf.length) console.log(`ℹ 🎧 Neue Kapitel (14 Tage) mit zu wenig Hören (mind. 2 order-Sätze mit sq, höchstens 64 Zeichen, und mind. 3 hear):\n  ${deaf.map(x => `${x[0]}: ${x[1]} Sätze, ${x[2]} hear`).join('\n  ')}`);
if (longRead.length) console.log(`ℹ 📖 Neue lange Lesetexte (über 400 Zeichen): Fragen zu einem Abschnitt mit read:[n] statt read:true (nur Vergleichsfragen über den ganzen Text bleiben read:true):\n  ${longRead.join('\n  ')}`);
console.log(bad.length ? bad.join('\n') : '✓ alle Daten in Ordnung');
process.exit(bad.length ? 1 : 0);
