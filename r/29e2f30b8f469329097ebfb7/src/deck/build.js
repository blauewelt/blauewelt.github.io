const pptxgen = require('pptxgenjs');
const { makeHelpers } = require('./helpers');

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 in
pres.author = 'Earth 2 research';
pres.title = 'Climate prediction: the research landscape (1 Sep 2026)';
const h = makeHelpers(pres);

require('./part1')(pres, h);
require('./part2')(pres, h);
require('./part3')(pres, h);
require('./part4')(pres, h);

const out = process.argv[2] || 'climate-prediction-landscape-2026-09.pptx';
pres.writeFile({ fileName: out }).then(f => console.log('wrote', f, 'slides:', h.count()));
