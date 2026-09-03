const pptxgen = require('pptxgenjs');
const fs = require('fs');
const { NOTES, notesText } = require('./helpers');
const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';
pres.title = 'Climate prediction: the research landscape (1 Sep 2026) — fixed-layout';
const files = fs.readdirSync('.').filter(f => /^pg-\d+\.png$/.test(f)).sort();
files.forEach((f, i) => {
  const s = pres.addSlide();
  s.addImage({ path: f, x: 0, y: 0, w: 13.333, h: 7.5 });
  const d = NOTES.find(x => x.n === i + 1); if (d) s.addNotes(notesText(d));
});
pres.writeFile({ fileName: 'deck-fixed-layout.pptx' }).then(o => console.log('wrote', o, files.length, 'slides'));
