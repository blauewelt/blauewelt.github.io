// Shared helpers for the climate-prediction landscape deck (pptxgenjs)
const C = {
  navy: '0B2E4A', ink: '1B2430', teal: '0B7F9E', amber: 'B0701A', purple: '6F4E9C',
  mute: '5B6B7A', line: 'D5DDE3', card: 'F1F5F8', white: 'FFFFFF',
  tealLight: 'E3F1F5', amberLight: 'F8EEDD', purpleLight: 'EEE8F5', rowAlt: 'F7F9FB',
  green: '2E7D4F', greenLight: 'E4F2EA', red: 'A33A2B', redLight: 'F7E4E0',
};
const HF = 'Georgia';   // headings (Google Slides-safe)
const BF = 'Calibri';   // body

const NOTES = (() => { try { return require('./notes.json'); } catch (e) { return []; } })();
function notesText(d) {
  if (!d) return '';
  const lines = ['KEY POINT', d.takeaway, ''];
  if (d.terms && d.terms.length) { lines.push('TERMS EXPLAINED'); d.terms.forEach(([t, e]) => lines.push(`• ${t} — ${e}`)); lines.push(''); }
  if (d.points && d.points.length) { lines.push('WHAT MATTERS ON THIS SLIDE'); d.points.forEach(p => lines.push(`• ${p}`)); }
  return lines.join('\n');
}

function makeHelpers(pres) {
  let n = 0;
  const W = 13.333, H = 7.5;

  function base(section, opts = {}) {
    const s = pres.addSlide();
    s.background = { color: opts.dark ? C.navy : C.white };
    n += 1;
    const fc = opts.dark ? 'A9C3D6' : C.mute;
    s.addText(`Climate prediction landscape · 1 Sep 2026 · ${n}`, {
      x: 0.5, y: 7.08, w: 6, h: 0.28, fontFace: BF, fontSize: 9, color: fc, isTextBox: true, margin: 0,
    });
    if (section) {
      s.addText(section, {
        x: 7.8, y: 7.08, w: 5.03, h: 0.28, align: 'right', fontFace: BF, fontSize: 9,
        color: opts.dark ? 'A9C3D6' : C.teal, bold: true, isTextBox: true, margin: 0,
      });
    }
    const nd = NOTES.find(d => d.n === n);
    if (nd) s.addNotes(notesText(nd));
    return s;
  }

  function title(s, t, sub, dark) {
    const L = t.length;
    const fs = L > 95 ? 19 : L > 75 ? 21 : L > 55 ? 23 : L > 40 ? 26 : 28;
    const lines = Math.ceil(L / (1400 / fs));
    const th = lines * fs * 1.22 / 72 + 0.06;
    s.addText(t, {
      x: 0.5, y: 0.28, w: 12.33, h: th, fontFace: HF, fontSize: fs, bold: true,
      color: dark ? C.white : C.navy, isTextBox: true, margin: 0, valign: 'top',
    });
    if (sub) {
      s.addText(sub, {
        x: 0.5, y: 0.28 + th + 0.02, w: 12.33, h: 0.4, fontFace: BF, fontSize: 12, italic: true,
        color: dark ? 'CFE0EC' : C.mute, isTextBox: true, margin: 0, valign: 'top',
      });
    }
  }

  // Dense table. Shared formatting lives on the table options (small, clean XML that
  // survives PPTX -> Google Slides conversion); cells carry only real overrides.
  function table(s, header, rows, { x = 0.5, y = 1.5, colW, fs = 9, hfs, rowH, altRows = true, w } = {}) {
    const totalW = w || colW.reduce((a, b) => a + b, 0);
    const hdr = header.map(hd => ({
      text: typeof hd === 'string' ? hd : hd.text,
      options: { bold: true, color: C.white, fill: { color: C.navy }, valign: 'middle' },
    }));
    const body = rows.map((r, i) => r.map(c => {
      if (typeof c === 'string') {
        return altRows && i % 2 === 1 ? { text: c, options: { fill: { color: C.rowAlt } } } : c;
      }
      const o = c.opts || {};
      const opts = {};
      const fill = o.fill || (altRows && i % 2 === 1 ? C.rowAlt : null);
      if (fill) opts.fill = { color: fill };
      if (o.bold) opts.bold = true;
      if (o.italic) opts.italic = true;
      if (o.color) opts.color = o.color;
      return Object.keys(opts).length ? { text: c.text, options: opts } : c.text;
    }));
    s.addTable([hdr, ...body], {
      x, y, w: totalW, colW, fontFace: BF, fontSize: fs, color: C.ink, valign: 'top',
      border: { type: 'solid', pt: 0.5, color: C.line },
      margin: [0.04, 0.06, 0.04, 0.06], autoPage: false, ...(rowH ? { rowH } : {}),
    });
  }

  // Card with heading + body (body may be string or array of runs / bullets)
  function card(s, { x, y, w, h, head, body, fill = C.card, headColor = C.navy, fs = 10.5, headFs = 12.5, bodyColor = C.ink, bullets = false }) {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { color: fill }, rectRadius: 0.08 });
    let by = y + 0.12;
    if (head) {
      s.addText(head, { x: x + 0.15, y: by, w: w - 0.3, h: 0.36, fontFace: HF, fontSize: headFs, bold: true, color: headColor, isTextBox: true, margin: 0, valign: 'top' });
      by += 0.4;
    }
    if (body) {
      let txt;
      if (Array.isArray(body)) {
        txt = body.map((b, i) => (typeof b === 'string'
          ? { text: b, options: { bullet: bullets ? { indent: 10 } : false, breakLine: i < body.length - 1, paraSpaceAfter: 3 } }
          : { text: b.text, options: { bullet: bullets ? { indent: 10 } : false, breakLine: i < body.length - 1, paraSpaceAfter: 3, ...(b.opts || {}) } }));
      } else txt = body;
      s.addText(txt, { x: x + 0.15, y: by, w: w - 0.3, h: y + h - by - 0.1, fontFace: BF, fontSize: fs, color: bodyColor, isTextBox: true, margin: 0, valign: 'top' });
    }
  }

  // Big stat callout
  function stat(s, { x, y, w, h = 1.25, value, label, color = C.teal, fill = C.card, vfs = 26, lfs = 9.5 }) {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { color: fill }, rectRadius: 0.08 });
    s.addText(value, { x: x + 0.1, y: y + 0.08, w: w - 0.2, h: 0.55, fontFace: HF, fontSize: vfs, bold: true, color, isTextBox: true, margin: 0, valign: 'top' });
    s.addText(label, { x: x + 0.1, y: y + 0.62, w: w - 0.2, h: h - 0.68, fontFace: BF, fontSize: lfs, color: C.ink, isTextBox: true, margin: 0, valign: 'top' });
  }

  function text(s, t, o) {
    s.addText(t, { fontFace: BF, fontSize: 10.5, color: C.ink, isTextBox: true, margin: 0, valign: 'top', ...o });
  }

  // Pill / tag
  function tag(s, t, { x, y, w = 1.6, h = 0.3, fill = C.teal, color = C.white, fs = 9 }) {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { color: fill }, rectRadius: 0.15 });
    s.addText(t, { x, y, w, h, fontFace: BF, fontSize: fs, bold: true, color, align: 'center', valign: 'middle', isTextBox: true, margin: 0 });
  }

  // Section divider
  function divider(num, t, sub, questions) {
    const s = base(null, { dark: true });
    s.addText(num, { x: 0.8, y: 1.0, w: 3, h: 0.8, fontFace: HF, fontSize: 40, bold: true, color: '7FB3CC', isTextBox: true, margin: 0 });
    const tfs = t.length > 48 ? 30 : 34;
    const tl = Math.ceil(t.length / (1500 / tfs));
    const th = tl * tfs * 1.22 / 72 + 0.1;
    s.addText(t, { x: 0.8, y: 1.85, w: 11.5, h: th, fontFace: HF, fontSize: tfs, bold: true, color: C.white, isTextBox: true, margin: 0, valign: 'top' });
    const sy = 1.85 + th + 0.15;
    if (sub) s.addText(sub, { x: 0.8, y: sy, w: 11.5, h: 0.9, fontFace: BF, fontSize: 15, color: 'CFE0EC', isTextBox: true, margin: 0, valign: 'top' });
    if (questions) {
      s.addText(questions.map((q, i) => ({ text: q, options: { bullet: { indent: 12 }, breakLine: i < questions.length - 1, paraSpaceAfter: 4 } })),
        { x: 0.8, y: sy + 1.0, w: 11.5, h: 2.3, fontFace: BF, fontSize: 13, color: C.white, isTextBox: true, margin: 0, valign: 'top' });
    }
    return s;
  }


  // Horizontal bar chart drawn from shapes. Native OOXML charts are the most
  // fragile thing in a PPTX -> Google Slides import (they get rasterised or
  // dropped); plain rectangles and text boxes convert one-to-one.
  function barChart(s, { x, y, w, h, labels, series, colors, axis, labW = 1.9, valW = 0.62, fmt }) {
    const fmtV = fmt || (v => (Number.isInteger(v) ? v.toLocaleString('en-US') : v.toFixed(1)));
    const max = Math.max(...series.flatMap(se => se.values.filter(v => v != null)));
    const multi = series.length > 1;
    let top = y;
    if (axis) {
      s.addText(axis, { x, y: top, w, h: 0.24, fontFace: BF, fontSize: 9, bold: true, color: C.mute, isTextBox: true, margin: 0, charSpacing: 0.6 });
      top += 0.32;
    }
    const legendH = multi ? 0.34 : 0;
    const rowH = (h - (top - y) - legendH) / labels.length;
    const barH = multi ? Math.min(0.13, (rowH - 0.1) / series.length) : Math.min(0.2, rowH - 0.12);
    const trackX = x + labW + 0.12;
    const trackW = w - labW - 0.12 - valW - 0.1;
    labels.forEach((lab, i) => {
      const ry = top + i * rowH;
      const live = series.map((se, j) => ({ v: se.values[i], j })).filter(o => o.v != null);
      const stackH = live.length * barH + (live.length - 1) * 0.03;
      s.addText(lab, { x, y: ry + (rowH - 0.24) / 2, w: labW, h: 0.24, align: 'right', fontFace: BF, fontSize: 9.5, color: C.ink, isTextBox: true, margin: 0, valign: 'middle' });
      live.forEach((o, k) => {
        const by = ry + (rowH - stackH) / 2 + k * (barH + 0.03);
        const bw = Math.max(0.012, o.v / max * trackW);
        if (o.v > 0) s.addShape(pres.shapes.RECTANGLE, { x: trackX, y: by, w: bw, h: barH, fill: { color: colors[multi ? o.j : (colors.length === labels.length ? i : 0)] }, line: { color: colors[multi ? o.j : (colors.length === labels.length ? i : 0)] } });
        s.addText(fmtV(o.v), { x: trackX + trackW + 0.06, y: by - 0.04, w: valW, h: barH + 0.08, fontFace: BF, fontSize: 9, bold: true, color: C.ink2 || C.mute, isTextBox: true, margin: 0, valign: 'middle' });
      });
    });
    if (multi) {
      const slot = (x + w - trackX) / series.length;
      const ly = y + h - 0.24;
      series.forEach((se, j) => {
        const lx = trackX + j * slot;
        s.addShape(pres.shapes.RECTANGLE, { x: lx, y: ly + 0.055, w: 0.13, h: 0.11, fill: { color: colors[j] }, line: { color: colors[j] } });
        s.addText(se.name, { x: lx + 0.18, y: ly, w: slot - 0.22, h: 0.22, fontFace: BF, fontSize: 8.5, color: C.ink, isTextBox: true, margin: 0, valign: 'middle' });
      });
    }
  }

  function sourceLine(s, t) {
    s.addText(t, { x: 0.5, y: 6.72, w: 12.33, h: 0.32, fontFace: BF, fontSize: 8, color: C.mute, isTextBox: true, margin: 0, valign: 'top', italic: true });
  }

  return { base, title, table, card, stat, text, tag, divider, barChart, sourceLine, C, HF, BF, W, H, count: () => n };
}

module.exports = { makeHelpers, C, HF, BF, NOTES, notesText };
