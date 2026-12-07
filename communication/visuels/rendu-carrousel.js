// Rend chaque .slide d'un carrousel HTML en image 1080x1350.
// Usage : node rendu-carrousel.js <dossier> [prefixe]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const dir = path.resolve(process.argv[2]);
  const prefixe = process.argv[3] || 'slide';
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto('file://' + dir + '/carrousel.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  const s = await p.$$('.slide');
  for (let i = 0; i < s.length; i++) await s[i].screenshot({ path: `${dir}/${prefixe}-${i + 1}.png` });
  await b.close();
})();
