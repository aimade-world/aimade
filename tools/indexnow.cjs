// Tells the IndexNow search engines (Bing and others) which addresses to read again. Run it after a release is live:
//   node tools/indexnow.cjs        (add --dry to print the request without sending it)
// The key is public by design: the engines fetch /<key>.txt from the site to confirm the sender owns it.
const fs=require('node:fs'),path=require('node:path'),root=path.join(__dirname,'..'),KEY='06489614f2f7c118a0e851c681b76b99',HOST='aimade.world';
const urlList=[...fs.readFileSync(path.join(root,'sitemap.xml'),'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]).filter(u=>u.startsWith(`https://${HOST}/`));
const body={host:HOST,key:KEY,keyLocation:`https://${HOST}/${KEY}.txt`,urlList};
if(process.argv.includes('--dry'))console.log(JSON.stringify(body));
else fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify(body)}).then(async r=>{console.log(r.status,r.statusText,(await r.text()).slice(0,300));if(!r.ok)process.exitCode=1});
