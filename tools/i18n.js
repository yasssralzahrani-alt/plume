// Lists every string Plume shows, and checks each language pack against that list.
//   node tools/i18n.js          check the packs in i18n/
//   node tools/i18n.js --list   print the strings
// Needs Playwright with Chromium.
const fs=require('fs'), path=require('path'), {chromium}=require('playwright');
const root=path.join(__dirname,'..'), src=fs.readFileSync(path.join(root,'index.html'),'utf8');
(async()=>{
  const b=await chromium.launch(), p=await b.newPage({locale:'en-US'});
  await p.route(/^https?:/,r=>r.abort());
  await p.goto('file://'+path.join(root,'index.html'));
  const keys=new Set(await p.evaluate(()=>[...STATIC.map(x=>x.key),...TIPS,...LVL.filter(Boolean)]));
  await b.close();
  for(const m of src.matchAll(/\b[TH]\((?:\\?')((?:[^'\\]|\\(?!'))+)\\?'/g)) keys.add(m[1]);
  const list=[...keys];
  if(process.argv.includes('--list')){ console.log(list.join('\n')); return; }
  const ph=s=>(s.match(/\{\w+\}/g)||[]).sort().join(); let bad=0;
  for(const f of fs.readdirSync(path.join(root,'i18n')).sort()){
    const d=JSON.parse(fs.readFileSync(path.join(root,'i18n',f),'utf8'));
    const missing=list.filter(k=>!d[k]), extra=Object.keys(d).filter(k=>!keys.has(k)), broken=list.filter(k=>d[k]&&ph(k)!==ph(d[k]));
    if(missing.length+extra.length+broken.length) bad++;
    console.log(f, list.length-missing.length+'/'+list.length, missing.length?'missing: '+missing.join(' | '):'', extra.length?'unused: '+extra.join(' | '):'', broken.length?'placeholders: '+broken.join(' | '):'');
  }
  process.exitCode=bad?1:0;
})();
