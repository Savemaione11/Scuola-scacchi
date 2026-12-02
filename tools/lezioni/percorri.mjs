/* Percorre ogni unità nel browser rispondendo correttamente a tutto (serve: npm run build, un server su :4173 che serve dist, e playwright). Uso: node tools/lezioni/percorri.mjs [id ...] */
import {createRequire} from 'node:module';import {readdirSync} from 'node:fs';
const require=createRequire(import.meta.url);const {chromium}=require('playwright');
const dir=new URL('../../src/areas/scuola/lessons/',import.meta.url).pathname;
const ids=process.argv.slice(2).length?process.argv.slice(2):readdirSync(dir).filter(f=>f.endsWith('.js')&&f!=='index.js'&&!f.startsWith('_')).map(f=>f.slice(0,-3));
const b=await chromium.launch();let bad=0;
for(const id of ids){
 const U=(await import(dir+id+'.js')).default;
 const p=await b.newPage({viewport:{width:1200,height:900}});const errs=[];
 p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts|ERR_|Failed to load/.test(m.text()))errs.push(m.text())});
 await p.route('**/fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await p.goto('http://localhost:4173/#scuola/'+id);await p.waitForTimeout(4200);await p.evaluate(()=>document.querySelectorAll('.bv').forEach(x=>x.remove()));
 const click=async sq=>{await p.click(`[data-sq="${sq}"]`)};
 const mv=async u=>{await click(u.slice(0,2));await click(u.slice(2,4));await p.waitForTimeout(100)};
 async function play(s){for(let k=0;k<s.line.length;k+=2){await mv(s.line[k]);await p.waitForTimeout(900)}}
 const fail=m=>{bad++;console.log(`  ✗ ${id}: ${m}`)};
 try{
  for(let i=0;i<U.passi.length;i++){
   const s=U.passi[i];await p.evaluate(i=>document.querySelector(`#steps button[data-i="${i}"]`).click(),i);await p.waitForTimeout(120);
   if(s.type==='click'){const a=Array.isArray(s.answer)?s.answer[0]:s.answer;await click(a);if(!await p.locator('.fb.ok').count())fail(`passo ${i+1} click non riconosciuto`)}
   else if(s.type==='play'){await play(s);if(!await p.locator('.fb.ok').count())fail(`passo ${i+1} play non completato`);}
   else if(s.type==='replay'){await p.click('#last');await p.waitForTimeout(150);if(!await p.locator('#next').count())fail(`passo ${i+1} replay senza Avanti`)}
   else if(s.type==='verify'){
    for(let j=0;j<s.items.length;j++){const q=s.items[j];
     if(q.type==='click'){await click(Array.isArray(q.answer)?q.answer[0]:q.answer)}
     else if(q.type==='play'){await play(q)}
     else{await p.click(`.mc button[data-x="${q.answer}"]`)}
     await p.waitForTimeout(200);if(!await p.locator('.fb.ok').count())fail(`verifica ${j+1} non riconosciuta`);
     const n=await p.locator('#vn').count();if(n)await p.click('#vn')}
    await p.waitForTimeout(100);await p.click('#next');await p.waitForTimeout(150);
    if(!/padronanza/.test(await p.textContent('#panel')))fail('riepilogo mancante');
   }}
 }catch(e){fail(e.message.split('\n')[0])}
 if(errs.length)fail('errori '+errs.join(' | '));
 console.log(`${id} fatto`);await p.close();
}
await b.close();console.log(bad?`${bad} problemi`:'tutto ok');process.exit(bad?1:0);
