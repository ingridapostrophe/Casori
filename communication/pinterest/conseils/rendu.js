const { chromium } = require('playwright');
(async () => {
  const d = process.argv[2];
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1000, height: 1500 } });
  await p.goto('file://' + d + '/conseils.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  const n = ['quand-envoyer-faire-part', 'que-mettre-site-mariage', 'retroplanning-mariage', 'que-mettre-faire-part', 'un-mois-avant', 'plan-de-table', 'liste-invites'];
  const s = await p.$$('.pin');
  for (let i = 0; i < s.length; i++) await s[i].screenshot({ path: `${d}/epingle-${n[i]}.png` });
  await b.close();
})();
