const {chromium}=require('playwright');const fs=require('fs');
const D=process.argv[2];const base=fs.readFileSync(D+'/epingle.html','utf8');
const S=[['minimalist','Minimalist',"L’élégance,","sans un mot de trop",'theme-minimalist.png'],
['dolce-vita','Dolce Vita',"Un air d’Italie","sur votre grand jour",'theme-dolce-vita.png'],
['floral','Floral',"Un jardin en fête","pour vos invités",'theme-floral.png'],
['catalan','Catalan',"Le cœur","en sang et or",'theme-catalan.png'],
['tramonto','Tramonto',"Un coucher de soleil","à partager",'theme-5.png']];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,nom,l1,l2,img] of S){
 const h=base.replace('Site de mariage · Floral','Site de mariage · '+nom).replace('Un jardin en fête<br><em>pour vos invités</em>',l1+'<br><em>'+l2+'</em>').replace('theme-floral.png',img);
 fs.writeFileSync(D+'/tmp-'+id+'.html',h);await p.goto('file://'+D+'/tmp-'+id+'.html');await p.waitForTimeout(500);
 await p.locator('#e').screenshot({path:D+'/epingle-'+id+'.png'});}
await b.close();})();
