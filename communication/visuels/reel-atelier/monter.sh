#!/bin/bash
# Monte le Reel vertical 1080x1920 : cadre Casorí (cadre.html) par-dessus la vidéo d'écran.
# Usage : ./monter.sh <video.webm> <sortie.mp4>
set -e
ICI="$(cd "$(dirname "$0")" && pwd)"
VIDEO="$1"
SORTIE="$2"
node -e "
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://$ICI/cadre.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  await p.screenshot({ path: '$ICI/cadre.png', omitBackground: true });
  await b.close();
})();"
# Vidéo : zone formulaire + téléphone (1100x760 à partir de x=0, y=40), mise à 1080 de large, posée à y=600.
ffmpeg -v error -y -f lavfi -i color=c=0xFBF8F3:s=1080x1920 -i "$VIDEO" -i "$ICI/cadre.png" \
  -filter_complex "[1:v]crop=1100:760:0:40,scale=1080:-2[v];[0:v][v]overlay=0:600:shortest=1[b];[b][2:v]overlay=0:0" \
  -r 30 -c:v libx264 -pix_fmt yuv420p -movflags +faststart -an "$SORTIE"
