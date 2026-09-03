// Build the interleaved slides+notes PDF: odd pages = slide image, even pages = plain-English notes.
const fs = require('fs');
const { chromium } = require('playwright');
const notes = require('./notes.json');
const titles = {};
{ // slide titles via the list shim
  const { C, HF, BF } = require('./helpers');
  const out = []; let cur = null; let n = 0;
  const pres = { shapes:{}, charts:{}, addSlide(){ cur={}; out.push(cur); return { set background(v){}, addText(){}, addShape(){}, addChart(){}, addTable(){}, addNotes(){} }; } };
  const h = { base:(sec)=>{const s=pres.addSlide(); n++; cur.n=n; cur.sec=sec; return s;}, title:(s,t)=>{cur.title=t;},
    table(){}, card(){}, stat(){}, text(){}, tag(){}, barChart(){}, sourceLine(){},
    divider:(num,t)=>{h.base(null); cur.title=`Section ${num} — ${t}`; cur.sec='Section divider'; return {};}, C, HF, BF, W:13.333, H:7.5, count:()=>n };
  require('./part1')(pres,h); require('./part2')(pres,h); require('./part3')(pres,h); require('./part4')(pres,h);
  out.forEach(s => { titles[s.n] = { title: s.title || 'Climate prediction: the research landscape', sec: s.sec || '' }; });
}
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
let pages = '';
for (let i = 1; i <= 49; i++) {
  const img = `pg-${String(i).padStart(2,'0')}.png`;
  pages += `<section class="page slide"><img src="${img}" alt="Slide ${i}"></section>\n`;
  const d = notes.find(x => x.n === i); const t = titles[i];
  const cols = d.terms.length > 12 ? 3 : d.terms.length > 5 ? 2 : 1;
  pages += `<section class="page notes" data-n="${i}">
  <header><span class="k">Notes for slide ${i}</span><span class="t">${esc(t.title)}</span>${t.sec ? `<span class="s">${esc(t.sec)}</span>` : ''}</header>
  <p class="take"><b>Key point.</b> ${esc(d.takeaway)}</p>
  <div class="body">
    <div class="terms" style="column-count:${cols}"><h3>Terms explained</h3><dl>${d.terms.map(([k,v]) => `<div class="def"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
    <div class="pts"><h3>What matters on this slide</h3><ul>${d.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
  </div>
  <footer>Climate prediction landscape · 1 Sep 2026 · notes ${i}</footer>
</section>\n`;
}
const html = `<!doctype html><html><head><meta charset="utf-8"><title>Climate prediction landscape — slides with notes</title>
<style>
@page { size: 13.333in 7.5in; margin: 0; }
html,body{margin:0;padding:0}
body{font-family:Carlito,Calibri,sans-serif;color:#1B2430;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:13.333in;height:7.5in;overflow:hidden;page-break-after:always;break-after:page;position:relative;background:#fff}
.page:last-child{page-break-after:auto}
.slide img{display:block;width:13.333in;height:7.5in}
.notes{padding:0.42in 0.55in 0.4in;font-size:12.2pt;line-height:1.32;background:#F7F9FB;box-sizing:border-box;display:flex;flex-direction:column}
header{display:flex;align-items:baseline;gap:0.18in;border-bottom:1.5px solid #0B2E4A;padding-bottom:0.08in;margin-bottom:0.14in;flex:none}
header .k{font-family:"DejaVu Serif",Georgia,serif;font-weight:700;color:#0B7F9E;font-size:1.05em;white-space:nowrap}
header .t{font-family:"DejaVu Serif",Georgia,serif;font-weight:700;color:#0B2E4A;font-size:1.05em;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
header .s{font-size:0.85em;color:#5B6B7A;font-weight:700;text-transform:uppercase;letter-spacing:.06em;white-space:nowrap}
.take{margin:0 0 0.14in;padding:0.1in 0.16in;background:#E3F1F5;border-radius:6px;font-size:1.08em;line-height:1.35;flex:none}
.take b{color:#0B2E4A}
.body{display:grid;grid-template-columns:1fr 3.55in;column-gap:0.32in;flex:1;min-height:0}
h3{font-family:"DejaVu Serif",Georgia,serif;font-size:0.98em;color:#0B2E4A;margin:0 0 0.06in;column-span:all}
.terms{column-gap:0.26in}
dl{margin:0}
.def{break-inside:avoid;margin:0 0 0.075in}
dt{font-weight:700;color:#0B2E4A;display:inline}
dt::after{content:" — ";color:#5B6B7A;font-weight:400}
dd{display:inline;margin:0}
.pts{background:#F8EEDD;border-radius:6px;padding:0.12in 0.16in;align-self:start}
.pts h3{color:#9A5F12}
.pts ul{margin:0;padding-left:0.18in}
.pts li{margin:0 0 0.07in}
footer{flex:none;font-size:0.8em;color:#5B6B7A;padding-top:0.08in}
</style></head><body>
${pages}
</body></html>`;
fs.writeFileSync('notes.html', html);

(async () => {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
  const p = await b.newPage();
  await p.goto('file:///home/claude/deck/notes.html');
  await p.waitForTimeout(800);
  // Auto-fit each notes page: shrink font until the content fits, then report.
  const report = await p.evaluate(() => {
    const out = [];
    document.querySelectorAll('.page.notes').forEach(pg => {
      let fs = 12.2;
      pg.style.fontSize = fs + 'pt';
      const fits = () => {
        const foot = pg.querySelector('footer').getBoundingClientRect().top;
        const els = [...pg.querySelectorAll('.def, .pts li, .pts h3, .terms h3, .take')];
        const maxB = Math.max(...els.map(e => e.getBoundingClientRect().bottom));
        const pr = pg.getBoundingClientRect();
        const inside = els.every(e => { const r = e.getBoundingClientRect(); return r.right <= pr.right - 2 && r.left >= pr.left + 2; });
        return maxB <= foot - 6 && inside && pg.scrollHeight <= pg.clientHeight + 1;
      };
      while (!fits() && fs > 7.4) { fs -= 0.2; pg.style.fontSize = fs.toFixed(1) + 'pt'; }
      out.push({ n: pg.dataset.n, fs: +fs.toFixed(1), ok: fits() });
    });
    return out;
  });
  const small = report.filter(r => r.fs < 9.0), bad = report.filter(r => !r.ok);
  console.log('min font', Math.min(...report.map(r => r.fs)), 'pt; pages below 8.6pt:', JSON.stringify(small), '; not fitting:', JSON.stringify(bad));
  await p.pdf({ path: 'slides-with-notes.pdf', width: '13.333in', height: '7.5in', printBackground: true, preferCSSPageSize: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await b.close();
})();
