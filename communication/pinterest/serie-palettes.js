const {chromium}=require('playwright');const fs=require('fs');const D=process.argv[2];
const base=fs.readFileSync(D+'/palette.html','utf8');
const P={bordeaux:['Bordeaux','&amp; champagne',[['#6E1F2F','Bordeaux'],['#C9A97A','Champagne'],['#F3ECE3','Ivoire']]],
sauge:['Sauge','&amp; rose ancien',[['#6F7F62','Vert sauge'],['#D4A6A6','Rose ancien'],['#E7E2D6','Lin']]],
terracotta:['Terracotta','&amp; sable',[['#9A5434','Terracotta'],['#D9A27E','Sable'],['#F1E6D8','Crème']]],
mediterranee:['Méditerranée','&amp; ocre',[['#2F4F6F','Bleu profond'],['#D9A441','Ocre'],['#E5EAEF','Brume']]]};
const ids=process.argv.slice(3);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const id of ids){const [t1,t2,c]=P[id];
 const n=c.map(([h,l])=>`<div class="n"><div class="rond" style="background:${h}"></div><div><div class="lib">${l}</div><div class="hex">${h}</div></div></div>`).join('');
 const h=base.replace('__T1__',t1).replace('__T2__',t2).replace('__ECRAN__','ecran-'+id+'.png').replace('__FOND__',c[2][0]).replace('__NUANCES__',n);
 fs.writeFileSync(D+'/tmp-'+id+'.html',h);await p.goto('file://'+D+'/tmp-'+id+'.html');await p.waitForTimeout(500);
 await p.locator('#e').screenshot({path:D+'/epingle-palette-'+id+'.png'});}
await b.close();})();
