const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const M='/home/user/casori/essentiel/modele', D=process.argv[2];
const P=[['bordeaux','bougainvillier'],['sauge','brin'],['terracotta','olivier'],['mediterranee','olivier']];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
const src=fs.readFileSync(M+'/index.html','utf8');
for(const [pal,motif] of P){
 const h=src.replace('palette: "sauge"','palette: "'+pal+'"').replace('motif: "brin"','motif: "'+motif+'"');
 const f=M+'/_tmp-'+pal+'.html';fs.writeFileSync(f,h);
 await p.goto('file://'+f);await p.waitForTimeout(6000);await p.evaluate(()=>window.scrollTo(0,900));await p.waitForTimeout(2500);await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(800);
 await p.screenshot({path:D+'/ecran-'+pal+'.png',fullPage:true,clip:{x:0,y:0,width:390,height:712}});fs.unlinkSync(f);}
await b.close();})();
