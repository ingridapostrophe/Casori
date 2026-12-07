// Enregistre une vidéo d'écran du configurateur de l'Atelier (couple fictif, sans paiement).
// Usage : node enregistrer.js <dossier-sortie>
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const sortie = process.argv[2];
  const page0 = process.argv[3] || 'https://casori.fr/atelier/creer/';
  const b = await chromium.launch();
  const ctx = await b.newContext({
    viewport: { width: 1280, height: 800 },
    recordVideo: { dir: sortie, size: { width: 1280, height: 800 } }
  });
  const p = await ctx.newPage();
  const pause = (ms) => p.waitForTimeout(ms);
  await p.goto(page0);
  await p.evaluate(() => document.fonts.ready);
  await pause(800);
  await p.click('#bascule [data-v="tel"]');
  await pause(900);

  // Étape 1 : les prénoms
  await p.click('#prenom1'); await p.fill('#prenom1', '');
  await p.type('#prenom1', 'Camille', { delay: 110 });
  await pause(300);
  await p.click('#prenom2'); await p.fill('#prenom2', '');
  await p.type('#prenom2', 'Hugo', { delay: 120 });
  await pause(1800);

  // Étape 2 : la date et le lieu
  await p.click('#etapes-nav [data-e="2"]');
  await pause(600);
  await p.fill('#date', '2027-09-18');
  await pause(400);
  await p.click('#lieu'); await p.fill('#lieu', '');
  await p.type('#lieu', 'Le Mas des Oliviers', { delay: 60 });
  await pause(1500);

  // Étape 4 : palette et motif
  await p.click('#etapes-nav [data-e="4"]');
  await pause(900);
  for (const pal of ['terracotta', 'mediterranee', 'bordeaux', 'sauge']) {
    await p.click(`#palettes [data-p="${pal}"]`);
    await pause(1300);
  }
  for (const m of ['olivier', 'bougainvillier', 'brin']) {
    await p.click(`#motifs [data-m="${m}"]`);
    await pause(1400);
  }
  await pause(1500);
  await ctx.close();
  await b.close();
})();
