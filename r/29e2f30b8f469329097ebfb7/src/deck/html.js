// Render the same deck content as a single self-contained HTML page by shimming the pptxgenjs API.
const fs = require('fs');
const { C, HF, BF } = require('./helpers');

const slides = [];
let cur = null;
const pres = {
  shapes: { ROUNDED_RECTANGLE: 'rr', RECTANGLE: 'r', OVAL: 'o', LINE: 'l' },
  charts: { BAR: 'bar' },
  addSlide() {
    cur = { blocks: [], notes: '', dark: false };
    slides.push(cur);
    const s = {
      set background(v) { cur.dark = v && v.color === C.navy; },
      addText(t, o = {}) { cur.blocks.push({ type: 'raw', text: t, o }); },
      addShape() {},
      addChart(_t, data, o = {}) { cur.blocks.push({ type: 'chart', data, o }); },
      addTable(rows, o = {}) { cur.blocks.push({ type: 'table', rows, o }); },
      addNotes(t) { cur.notes = t; },
    };
    return s;
  },
};

// Helpers shim: records semantic blocks (mirrors helpers.js signatures)
function makeHelpers() {
  let n = 0;
  const base = (section, opts = {}) => { const s = pres.addSlide(); n += 1; cur.n = n; cur.section = section; cur.dark = !!opts.dark; return s; };
  const title = (s, t, sub) => { cur.title = t; cur.subtitle = sub; };
  const table = (s, header, rows, o = {}) => cur.blocks.push({ type: 'table', header, rows, o });
  const card = (s, o) => cur.blocks.push({ type: 'card', ...o });
  const stat = (s, o) => cur.blocks.push({ type: 'stat', ...o });
  const text = (s, t, o = {}) => cur.blocks.push({ type: 'text', text: t, o });
  const tag = (s, t, o = {}) => cur.blocks.push({ type: 'tag', text: t, o });
  const barChart = (s, o) => cur.blocks.push({ type: 'chart', o: { chartColors: o.colors, axis: o.axis }, data: o.series.map(se => ({ name: se.name, labels: o.labels, values: se.values })) });
  const divider = (num, t, sub, questions) => { base(null, { dark: true }); cur.divider = { num, t, sub, questions }; return {}; };
  const sourceLine = (s, t) => cur.blocks.push({ type: 'source', text: t });
  return { base, title, table, card, stat, text, tag, divider, barChart, sourceLine, C, HF, BF, W: 13.333, H: 7.5, count: () => n };
}
const h = makeHelpers();
require('./part1')(pres, h);
require('./part2')(pres, h);
require('./part3')(pres, h);
require('./part4')(pres, h);

// ---------- rendering ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fillClass = (fill, headColor) => {
  if (fill === C.amberLight || headColor === C.amber) return 'amber';
  if (fill === C.tealLight) return 'teal';
  if (fill === C.greenLight) return 'green';
  if (fill === C.redLight) return 'red';
  return '';
};
const colorClass = c => (c === C.amber ? 'c-amber' : c === C.purple ? 'c-purple' : 'c-teal');

function renderRuns(t) {
  if (Array.isArray(t)) {
    const isList = t.some(r => r.options && r.options.bullet);
    if (isList) return `<ul>${t.map(r => `<li>${esc(r.text)}</li>`).join('')}</ul>`;
    return `<p>${t.map(r => esc(r.text)).join('')}</p>`;
  }
  return String(t).split('\n').map(p => `<p>${esc(p)}</p>`).join('');
}

function renderCardBody(body, bullets) {
  if (!body) return '';
  if (Array.isArray(body)) {
    const items = body.map(b => (typeof b === 'string' ? b : b.text));
    return bullets ? `<ul>${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>` : items.map(i => `<p>${esc(i)}</p>`).join('');
  }
  return `<p>${esc(body)}</p>`;
}

function renderTable(b) {
  const cell = c => (typeof c === 'string' ? { text: c, opts: {} } : { text: c.text, opts: c.opts || {} });
  const cls = o => [o.fill === C.amberLight ? 'amber' : '', o.bold ? 'b' : '', o.color === C.teal ? 'c-teal' : o.color === C.amber ? 'c-amber' : ''].filter(Boolean).join(' ');
  const colW = (b.o && b.o.colW) || [];
  const tot = colW.reduce((a, x) => a + x, 0) || 1;
  const cols = colW.length ? `<colgroup>${colW.map(w => `<col style="width:${(w / tot * 100).toFixed(3)}%">`).join('')}</colgroup>` : '';
  const minW = Math.max(620, Math.round(tot * 78));
  const head = b.header.map(x => `<th scope="col">${esc(typeof x === 'string' ? x : x.text)}</th>`).join('');
  const rows = b.rows.map(r => `<tr>${r.map((c, k) => { const kk = cell(c); const cl = cls(kk.opts); const tag = k === 0 ? 'th' : 'td'; const sc = k === 0 ? ' scope="row"' : ''; return `<${tag}${sc}${cl ? ` class="${cl}"` : ''}>${esc(kk.text)}</${tag}>`; }).join('')}</tr>`).join('');
  return `<div class="tw" tabindex="0"><table style="min-width:${minW}px">${cols}<thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

function renderChart(b) {
  const series = b.data;
  const labels = series[0].labels;
  const max = Math.max(...series.flatMap(s => s.values.filter(v => v != null)));
  const colors = b.o.chartColors || [C.teal];
  const multi = series.length > 1;
  const perBar = !multi && colors.length === labels.length;
  const fmt = v => (Number.isInteger(v) ? v.toLocaleString('en-US') : v.toFixed(1));
  const rows = labels.map((lab, i) => {
    const live = series.map((se, j) => ({ v: se.values[i], j })).filter(x => x.v != null && (multi ? x.v !== 0 : true));
    const bars = live.map(({ v, j }) => {
      const col = multi ? colors[j % colors.length] : perBar ? colors[i] : colors[0];
      return `<span class="bar" style="width:${(v / max * 100).toFixed(2)}%;background:#${col}"${v === 0 ? ' hidden' : ''}></span>`;
    }).join('');
    const vals = live.map(({ v }) => `<span class="bval">${esc(fmt(v))}</span>`).join('');
    return `<div class="blab">${esc(lab)}</div><div class="btrack">${bars}</div><div class="bvals">${vals}</div>`;
  }).join('');
  const legend = multi ? `<div class="legend">${series.map((se, j) => `<span><i style="background:#${colors[j % colors.length]}"></i>${esc(se.name)}</span>`).join('')}</div>` : '';
  const cap = `<div class="caxis">${esc(b.o.axis || series[0].name)}</div>`;
  return `<figure class="chart">${cap}<div class="bars">${rows}</div>${legend}</figure>`;
}

// Group consecutive positioned blocks into visual rows by their y coordinate,
// then lay each row out with grid columns proportional to the deck's own widths.
function groupRows(items) {
  const rows = [];
  items.forEach(it => {
    const last = rows[rows.length - 1];
    if (last && Math.abs((last.y ?? 0) - (it.y ?? 0)) < 0.35) last.items.push(it);
    else rows.push({ y: it.y ?? 0, items: [it] });
  });
  return rows;
}
function rowGrid(cls, rows, renderItem) {
  return rows.map(r => {
    const cols = r.items.map(it => `${(it.w || 1).toFixed(2)}fr`).join(' ');
    return `<div class="${cls}" style="--cols:${cols}">${r.items.map(renderItem).join('')}</div>`;
  }).join('');
}

function renderSlide(sl, idx) {
  if (sl.divider) {
    const d = sl.divider;
    return `<section class="divider" id="sec-${d.num}"><div class="dnum">${d.num}</div><h2>${esc(d.t)}</h2><p class="lede">${esc(d.sub)}</p>${d.questions ? `<ul>${d.questions.map(q => `<li>${esc(q)}</li>`).join('')}</ul>` : ''}${renderNotes(sl.n)}</section>`;
  }
  // Title slide: special-case
  if (idx === 0) {
    const raws = sl.blocks.filter(b => b.type === 'raw').map(b => b.text);
    const cells = [];
    for (let i = 3; i + 2 < raws.length; i += 3) cells.push(raws.slice(i, i + 3));
    return `<header class="hero" id="top"><p class="eyebrow">${esc(raws[2])}</p><h1>${esc(raws[0])}</h1><p class="lede">${esc(raws[1])}</p>
<nav class="secgrid" aria-label="Sections">${cells.map(c => `<a href="#sec-${c[0]}"><span class="l">${esc(c[0])}</span><span class="n">${esc(c[1])}</span><span class="s">${esc(c[2])}</span></a>`).join('')}</nav>${renderNotes(1)}</header>`;
  }
  let html = `<section class="slide" id="s${sl.n}"><div class="meta"><span class="num">${sl.n}</span>${sl.section ? `<span class="sec">${esc(sl.section)}</span>` : ''}</div>`;
  if (sl.title) html += `<h2>${esc(sl.title)}</h2>`;
  if (sl.subtitle) html += `<p class="sub">${esc(sl.subtitle)}</p>`;
  // group consecutive blocks
  const blocks = sl.blocks; let i = 0;
  while (i < blocks.length) {
    const b = blocks[i];
    if (b.type === 'card') {
      const grp = []; while (i < blocks.length && blocks[i].type === 'card') grp.push(blocks[i++]);
      html += rowGrid('cards', groupRows(grp), c => `<div class="card ${fillClass(c.fill, c.headColor)}">${c.head ? `<h3>${esc(c.head)}</h3>` : ''}${renderCardBody(c.body, c.bullets)}</div>`);
    } else if (b.type === 'stat') {
      const grp = []; while (i < blocks.length && blocks[i].type === 'stat') grp.push(blocks[i++]);
      html += rowGrid('stats', groupRows(grp), t => `<div class="stat"><div class="v ${colorClass(t.color)}">${esc(t.value)}</div><div class="l">${esc(t.label)}</div></div>`);
    } else if (b.type === 'tag') {
      // tag + following text(s) form a labelled row (questions slide, honest list)
      const rows = [];
      while (i < blocks.length && blocks[i].type === 'tag') {
        const t = blocks[i++]; const txts = [];
        while (i < blocks.length && blocks[i].type === 'text') txts.push(blocks[i++]);
        rows.push({ t, txts });
      }
      const hasAside = rows.some(r => r.txts.length > 1);
      html += `<ul class="tagrows${hasAside ? ' wide' : ''}">${rows.map(r => `<li><span class="tag">${esc(r.t.text)}</span><span class="main">${esc((r.txts[0] || {}).text || '')}</span>${hasAside ? `<span class="aside">${esc((r.txts[1] || {}).text || '')}</span>` : ''}</li>`).join('')}</ul>`;
    } else if (b.type === 'table') {
      html += renderTable(b); i++;
    } else if (b.type === 'chart') {
      html += renderChart(b); i++;
    } else if (b.type === 'text' && (b.o || {}).fontFace === HF && blocks[i + 1] && blocks[i + 1].type === 'text' && !(blocks[i + 1].o || {}).fontFace) {
      const items = [];
      while (i + 1 < blocks.length && blocks[i].type === 'text' && (blocks[i].o || {}).fontFace === HF && blocks[i + 1].type === 'text' && !(blocks[i + 1].o || {}).fontFace) {
        items.push([blocks[i].text, blocks[i + 1].text]); i += 2;
      }
      html += `<dl class="timeline">${items.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
    } else if (b.type === 'text') {
      const o = b.o || {};
      if (o.fontFace === HF) html += `<h3 class="rawh">${esc(b.text)}</h3>`;
      else if (o.italic || o.color === C.mute) html += `<p class="note">${esc(b.text)}</p>`;
      else html += `<p>${esc(b.text)}</p>`;
      i++;
    } else if (b.type === 'raw') {
      const o = b.o || {};
      if (o.fontFace === HF) html += `<h3 class="rawh">${esc(b.text)}</h3>`;
      else html += renderRuns(b.text);
      i++;
    } else if (b.type === 'source') {
      html += `<p class="src">${esc(b.text)}</p>`; i++;
    } else i++;
  }
  html += renderNotes(sl.n);
  html += '</section>';
  return html;
}
const NOTES = require('./notes.json');
function renderNotes(n) {
  const d = NOTES.find(x => x.n === n);
  if (!d) return '';
  return `<details class="pnotes"><summary>Plain-English notes <span class="cnt">${d.terms.length} terms</span></summary>
<p class="take"><b>Key point.</b> ${esc(d.takeaway)}</p>
<div class="pn-body"><div class="pn-terms"><h4>Terms explained</h4><dl>${d.terms.map(([k, v]) => `<div class="def"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
<div class="pn-pts"><h4>What matters on this slide</h4><ul>${d.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div></div></details>`;
}

const body = slides.map(renderSlide).join('\n');
const nav = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map(l => `<a href="#sec-${l}">${l}</a>`).join('');

const page = `<title>Climate Prediction Landscape 2026</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Source+Sans+3:ital,wght@0,400;0,600;1,400&display=swap">
<style>
:root{--bg:#F9FBFB;--surface:#FFFFFF;--card:#EEF3F6;--ink:#1B2430;--ink2:#4A5866;--mute:#6B7A88;--line:#D3DCE3;--navy:#0B2E4A;--teal:#0B7F9E;--teal-bg:#E1F0F4;--amber:#9A5F12;--amber-bg:#F7ECD9;--purple:#6F4E9C;--green:#2E7D4F;--green-bg:#E3F1E9;--red:#A33A2B;--red-bg:#F6E3DF;--th:#0B2E4A;--th-ink:#FFFFFF;--dark-bg:#0B2E4A;--dark-ink:#EAF2F7;--dark-mute:#A9C3D6;}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--bg:#0D161E;--surface:#13202B;--card:#182735;--ink:#E6EEF3;--ink2:#C3CFD9;--mute:#8FA1B1;--line:#2A3B4A;--navy:#CFE0EC;--teal:#5FC0D8;--teal-bg:#12303B;--amber:#E0A85A;--amber-bg:#33281A;--purple:#B9A2DD;--green:#7CC79A;--green-bg:#17301F;--red:#E48A7B;--red-bg:#3A1F1B;--th:#1E3A52;--th-ink:#EAF2F7;--dark-bg:#081C2C;}}
:root[data-theme="dark"]{--bg:#0D161E;--surface:#13202B;--card:#182735;--ink:#E6EEF3;--ink2:#C3CFD9;--mute:#8FA1B1;--line:#2A3B4A;--navy:#CFE0EC;--teal:#5FC0D8;--teal-bg:#12303B;--amber:#E0A85A;--amber-bg:#33281A;--purple:#B9A2DD;--green:#7CC79A;--green-bg:#17301F;--red:#E48A7B;--red-bg:#3A1F1B;--th:#1E3A52;--th-ink:#EAF2F7;--dark-bg:#081C2C;}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Source Sans 3",Calibri,"Segoe UI",system-ui,sans-serif;font-size:15.5px;line-height:1.5;-webkit-font-smoothing:antialiased}
h1,h2,h3,.dnum,.stat .v,.secgrid .l{font-family:Fraunces,Georgia,"Times New Roman",serif}
h1,h2,h3{text-wrap:balance;margin:0;color:var(--navy)}
a{color:var(--teal)}
.topnav{position:sticky;top:0;z-index:5;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid var(--line);display:flex;gap:6px;align-items:center;padding:8px 20px;font-size:13px}
.topnav .t{margin-right:auto;font-weight:600;color:var(--ink2);letter-spacing:.02em}
.topnav a{display:inline-block;min-width:28px;text-align:center;padding:3px 7px;border-radius:999px;border:1px solid var(--line);color:var(--ink2);text-decoration:none;font-weight:600}
.topnav a:hover,.topnav a:focus-visible{border-color:var(--teal);color:var(--teal);outline:none}
main{max-width:1180px;margin:0 auto;padding:0 24px 80px}
.hero{padding:64px 0 40px}
.hero .eyebrow{text-transform:uppercase;letter-spacing:.12em;font-size:12px;color:var(--teal);font-weight:600;margin:0 0 14px}
.hero h1{font-size:clamp(34px,5vw,58px);line-height:1.05;font-weight:600;max-width:20ch}
.hero .lede{font-size:19px;color:var(--ink2);max-width:62ch;margin:18px 0 28px}
.secgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px}
.secgrid a{display:grid;grid-template-columns:34px 1fr;grid-template-rows:auto auto;column-gap:10px;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--surface);text-decoration:none;color:var(--ink)}
.secgrid a:hover{border-color:var(--teal)}
.secgrid .l{grid-row:1/3;font-size:24px;font-weight:600;color:var(--teal);line-height:1}
.secgrid .n{font-weight:600}
.secgrid .s{font-size:13px;color:var(--mute)}
.divider{margin:56px 0 24px;padding:36px 32px;border-radius:14px;background:var(--dark-bg);color:var(--dark-ink);scroll-margin-top:60px}
.divider .dnum{font-size:44px;font-weight:600;color:#7FB3CC;line-height:1}
.divider h2{color:var(--dark-ink);font-size:clamp(26px,3.4vw,38px);font-weight:600;margin:6px 0 10px}
.divider .lede{color:var(--dark-mute);font-size:17px;max-width:75ch;margin:0 0 14px}
.divider ul{margin:0;padding-left:20px;color:var(--dark-ink);max-width:90ch}
.divider li{margin:4px 0}
.slide{padding:34px 0 18px;border-top:1px solid var(--line);scroll-margin-top:60px}
.slide .meta{display:flex;gap:10px;align-items:baseline;font-size:12px;color:var(--mute);margin-bottom:8px}
.slide .meta .num{font-variant-numeric:tabular-nums;font-weight:600}
.slide .meta .sec{color:var(--teal);font-weight:600;letter-spacing:.04em;text-transform:uppercase;font-size:11px}
.slide h2{font-size:clamp(22px,2.6vw,30px);font-weight:600;line-height:1.2;max-width:34ch}
.slide .sub{color:var(--mute);font-style:italic;margin:8px 0 18px;max-width:100ch}
.tw{overflow-x:auto;margin:14px 0;border:1px solid var(--line);border-radius:8px;background:var(--surface)}
.tw:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
table{border-collapse:collapse;width:100%;table-layout:fixed;font-size:13.5px;line-height:1.35}
th,td{padding:7px 10px;vertical-align:top;text-align:left;overflow-wrap:anywhere;hyphens:auto}
thead th{background:var(--th);color:var(--th-ink);font-weight:600;font-size:12.5px;vertical-align:bottom;position:sticky;top:0;z-index:1}
tbody th{font-weight:600;color:var(--ink)}
tbody th,tbody td{border-top:1px solid var(--line)}
tbody tr:nth-child(even) th,tbody tr:nth-child(even) td{background:color-mix(in srgb,var(--card) 55%,var(--surface))}
.amber{background:var(--amber-bg)!important}
.b{font-weight:600}
.c-teal{color:var(--teal);font-weight:600}
.c-amber{color:var(--amber);font-weight:600}
.cards{display:grid;grid-template-columns:var(--cols);align-items:stretch;gap:14px;margin:14px 0}
.card{background:var(--card);border-radius:10px;padding:16px 18px;font-size:14.5px;min-width:0}
.card h3{font-size:16.5px;font-weight:600;margin-bottom:8px}
.card p{margin:0 0 8px}.card p:last-child{margin-bottom:0}
.card ul{margin:0;padding-left:18px}.card li{margin:0 0 6px}
.card.amber{background:var(--amber-bg)}.card.amber h3{color:var(--amber)}
.card.teal{background:var(--teal-bg)}
.card.green{background:var(--green-bg)}.card.green h3{color:var(--green)}
.card.red{background:var(--red-bg)}.card.red h3{color:var(--red)}
.stats{display:grid;grid-template-columns:var(--cols);align-items:stretch;gap:12px;margin:14px 0}
.stat{background:var(--card);border-radius:10px;padding:14px 16px;min-width:0;display:flex;flex-direction:column}
.stat .v{font-size:clamp(21px,2.1vw,28px);font-weight:600;line-height:1.1;font-variant-numeric:tabular-nums;margin-bottom:6px;overflow-wrap:anywhere}
.stat .l{font-size:13px;color:var(--ink2)}
.v.c-teal{color:var(--teal)}.v.c-amber{color:var(--amber)}.v.c-purple{color:var(--purple)}
.tagrows{list-style:none;padding:0;margin:14px 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(430px,1fr));gap:10px}
.tagrows li{display:grid;grid-template-columns:auto 1fr;column-gap:12px;align-items:start;background:var(--card);border-radius:10px;padding:11px 14px}
.tagrows.wide{grid-template-columns:1fr}
.tagrows.wide li{grid-template-columns:auto 1fr max-content}
.tag{background:var(--navy);color:var(--bg);font-weight:700;font-size:12px;border-radius:999px;padding:3px 10px;margin-top:2px;align-self:start}
.tagrows .main{min-width:0}
.tagrows .aside{font-size:13px;color:var(--teal);font-weight:600;white-space:nowrap;padding-top:2px}
.timeline{display:grid;grid-template-columns:max-content 1fr;column-gap:22px;row-gap:12px;margin:16px 0;align-items:baseline}
.timeline dt{font-family:Fraunces,Georgia,serif;font-size:19px;font-weight:600;color:var(--teal);font-variant-numeric:tabular-nums;border-top:1px solid var(--line);padding-top:10px}
.timeline dd{margin:0;border-top:1px solid var(--line);padding-top:10px;min-width:0}
.note{font-size:13.5px;color:var(--mute);font-style:italic;max-width:90ch}
.rawh{font-size:17px;margin:18px 0 6px}
.slide ul{max-width:100ch}
.slide > p{max-width:100ch}
.src{font-size:12px;color:var(--mute);font-style:italic;border-top:1px dashed var(--line);padding-top:8px;margin:14px 0 0;max-width:none}
.chart{margin:14px 0;padding:16px 18px;background:var(--surface);border:1px solid var(--line);border-radius:10px}
.caxis{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--mute);font-weight:600;margin-bottom:12px}
.bars{display:grid;grid-template-columns:minmax(110px,20ch) minmax(0,1fr) max-content;column-gap:14px;row-gap:9px;align-items:center}
.blab{font-size:13px;color:var(--ink);text-align:right;line-height:1.25}
.btrack,.bvals{display:flex;flex-direction:column;gap:4px;min-width:0}
.btrack{align-items:flex-start}
.bvals{align-items:flex-end}
.bar{height:13px;border-radius:2px;min-width:2px;display:block}
.bval{font-size:12.5px;color:var(--ink2);font-variant-numeric:tabular-nums;font-weight:600;white-space:nowrap;line-height:13px}
.legend{display:flex;gap:16px;flex-wrap:wrap;font-size:12.5px;color:var(--ink2);margin-top:14px;padding-top:12px;border-top:1px solid var(--line)}
.legend i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:6px;vertical-align:-1px}
footer{margin-top:40px;font-size:12.5px;color:var(--mute);border-top:1px solid var(--line);padding-top:14px}
.pnotes{margin:18px 0 4px;border:1px solid var(--line);border-radius:10px;background:var(--surface);font-size:14px}
.pnotes summary{cursor:pointer;padding:10px 16px;font-weight:600;color:var(--teal);list-style:none;display:flex;align-items:center;gap:10px}
.pnotes summary::before{content:"";width:0;height:0;border-left:6px solid currentColor;border-top:5px solid transparent;border-bottom:5px solid transparent;transition:transform .15s}
.pnotes[open] summary::before{transform:rotate(90deg)}
.pnotes summary .cnt{font-weight:400;color:var(--mute);font-size:12.5px;margin-left:auto}
.pnotes summary:focus-visible{outline:2px solid var(--teal);outline-offset:-2px;border-radius:10px}
.pnotes .take{margin:0 16px 12px;padding:10px 14px;background:var(--teal-bg);border-radius:8px}
.pnotes .take b{color:var(--navy)}
.pn-body{display:grid;grid-template-columns:1fr 320px;gap:18px;padding:0 16px 16px}
.pnotes h4{font-family:Fraunces,Georgia,serif;font-size:14.5px;margin:0 0 8px;color:var(--navy)}
.pn-terms dl{margin:0;columns:2;column-gap:22px}
.pn-terms .def{break-inside:avoid;margin:0 0 7px}
.pn-terms dt{display:inline;font-weight:600;color:var(--navy)}
.pn-terms dt::after{content:" — ";color:var(--mute);font-weight:400}
.pn-terms dd{display:inline;margin:0}
.pn-pts{background:var(--amber-bg);border-radius:8px;padding:12px 14px;align-self:start}
.pn-pts h4{color:var(--amber)}
.pn-pts ul{margin:0;padding-left:18px}.pn-pts li{margin:0 0 6px}
.divider .pnotes{background:transparent;border-color:rgba(255,255,255,.25);color:var(--dark-ink)}
.divider .pnotes summary{color:#7FB3CC}
.divider .pnotes .take{background:rgba(255,255,255,.08)}.divider .pnotes .take b,.divider .pnotes h4,.divider .pn-terms dt{color:var(--dark-ink)}
.divider .pn-pts{background:rgba(255,255,255,.08)}.divider .pn-pts h4{color:#E0A85A}
.hero .pnotes{margin-top:22px}
@media (max-width:820px){.pn-body{grid-template-columns:1fr}.pn-terms dl{columns:1}}
@media (max-width:820px){
  .cards,.stats{grid-template-columns:1fr!important}
  .tagrows{grid-template-columns:1fr}
  .tagrows.wide li{grid-template-columns:auto 1fr}
  .tagrows .aside{grid-column:2;white-space:normal}
  .bars{grid-template-columns:1fr max-content;row-gap:5px}
  .blab{text-align:left;grid-column:1/-1;margin-top:6px}
  .timeline{grid-template-columns:1fr;row-gap:4px}
  .timeline dd{border-top:0;padding-top:0;margin-bottom:10px}
}
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
</style>
<div class="topnav"><span class="t">Climate prediction landscape · 1 Sep 2026</span>${nav}<a href="#top" aria-label="Back to top">↑</a></div>
<main>
${body}
<footer>Compiled 1 September 2026 for the Earth 2 representation-model programme from seven research notes built on primary sources fetched that day. A PowerPoint version of this deck (Georgia/Calibri, Google-Slides-safe) accompanies it.</footer>
</main>
`;
fs.writeFileSync('climate-prediction-landscape.html', page);
console.log('html written, slides:', slides.length, 'bytes:', page.length);
