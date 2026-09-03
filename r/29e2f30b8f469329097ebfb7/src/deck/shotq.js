const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
  for (const [w, tag] of [[1440, 'w'], [1180, 'm'], [780, 'n']]) {
    const p = await b.newPage({ viewport: { width: w, height: 1000 }, reducedMotion: 'reduce' });
    await p.goto('file:///home/claude/deck/climate-prediction-landscape.html');
    await p.waitForTimeout(1200);
    for (const id of ['s6', 's15', 's21', 's27', 's39', 's45']) {
      await p.evaluate(i => window.scrollTo({ top: document.getElementById(i).offsetTop - 46, behavior: 'instant' }), id);
      await p.waitForTimeout(200);
      await p.screenshot({ path: `q-${tag}-${id}.png` });
    }
    // overflow check
    const bad = await p.evaluate(() => {
      const out = [];
      if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push('BODY H-SCROLL ' + document.documentElement.scrollWidth);
      document.querySelectorAll('.card,.stat,.tagrows li,.chart,section').forEach(el => {
        if (el.scrollWidth > el.clientWidth + 2) out.push('OVERFLOW ' + el.className + ' ' + el.scrollWidth + '>' + el.clientWidth);
      });
      return out.slice(0, 12);
    });
    console.log(tag, w, JSON.stringify(bad));
    await p.close();
  }
  await b.close();
})();
