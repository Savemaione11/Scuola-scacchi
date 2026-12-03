/* Percorre le verifiche di capitolo nel browser rispondendo giusto a tutto (serve: npm run build e un server su :4173).
   Le domande sono a caso: si riconoscono dalla posizione in tavola (case occupate e colore) confrontandole con campo.json.
   Uso: node tools/scuola/percorri-verifiche.mjs [capitoli...]   (FOTO=cartella salva le schermate a 1280 e 390) */
import {createRequire} from 'node:module';import {readFileSync} from 'node:fs';
import {Chess} from 'chess.js';
const require=createRequire(import.meta.url);const {chromium}=require('playwright');
const campo=JSON.parse(readFileSync(new URL('../../src/areas/scuola/campo.json',import.meta.url)));
const {CAPITOLI}=await import('../../src/areas/scuola/curriculum.js');
const tutte=Object.values(campo).flat();
const firma=fen=>{const g=new Chess(fen);const o=[];for(const r of g.board())for(const x of r)if(x)o.push(x.color);return g.board().flat().map(x=>x?x.color:'-').join('')};
const perFirma={};for(const q of tutte)(perFirma[firma(q.fen)+'|'+q.q]=perFirma[firma(q.fen)+'|'+q.q]||[]).push(q);
const capitoli=process.argv.slice(2).length?process.argv.slice(2).map(Number):CAPITOLI.map(c=>c.n);
const b=await chromium.launch();let bad=0;
const ctx0=null;
const tuttiId=CAPITOLI.flatMap(c=>c.u.map(([,id])=>id));
for(const [w,h] of process.env.FOTO?[[1280,800],[390,844]]:[[1280,800]]){
for(const n of capitoli){
  const p=await b.newPage({viewport:{width:w,height:h}});p.setDefaultTimeout(5000);const errs=[];
  p.on('pageerror',e=>errs.push(e.message));
  await p.route('**/fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
  await p.addInitScript(ids=>{localStorage.setItem('profilo.benvenuto','true');localStorage.setItem('scuola.progress',JSON.stringify({done:ids,reviews:{}}))},tuttiId);
  await p.goto('http://localhost:4173/#scuola/verifica-'+n);await p.waitForTimeout(3500);await p.evaluate(()=>document.querySelectorAll('.bv').forEach(x=>x.remove()));
  const fail=m=>{bad++;console.log(`  ✗ capitolo ${n} (${w}): ${m}`)};
  const leggi=()=>p.evaluate(()=>{const s=[];for(let r=8;r>=1;r--)for(const f of 'abcdefgh'){const pc=document.querySelector(`.board [data-sq="${f+r}"] .pc`);s.push(pc?(pc.classList.contains('w')?'w':'b'):'-')}return s.join('')});
  const click=async sq=>{await p.click(`[data-sq="${sq}"]`)};
  for(let j=0;j<10;j++){
    if(!await p.locator('.vprog').count()){fail(`domanda ${j+1} non trovata`);break}
    const testo=await p.locator('#panel > p:not(.src)').first().textContent({timeout:3000});
    const f=await leggi();
    let q=(perFirma[f+'|'+testo.trim()]||[])[0];
    if(!q){const cand=tutte.filter(x=>x.q===testo.trim()&&firma(x.fen)===f);q=cand[0]}
    if(!q){fail(`domanda ${j+1} sconosciuta: ${testo}`);break}
    if(process.env.FOTO&&j<3)await p.screenshot({path:`${process.env.FOTO}/cap${n}-${w}-${j+1}-${q.type}.png`});
    if(q.type==='click')await click([].concat(q.answer)[0]);
    else if(q.type==='play'){for(let k=0;k<q.line.length;k+=2){await click(q.line[k].slice(0,2));await click(q.line[k].slice(2,4));if(q.line[k][4]){await p.waitForTimeout(150);if(await p.locator('.promo').count())await p.click(`.promo [data-t="${q.line[k][4]}"]`)}await p.waitForTimeout(950)}}
    else await p.click(`.mc button[data-x="${q.answer}"]`);
    await p.waitForTimeout(250);
    if(!await p.locator('.fb.ok').count())fail(`domanda ${j+1} (${q.type}, ${q.fonte}) non riconosciuta`);
    if(await p.locator('#vn').count())await p.click('#vn');else break;
  }
  await p.waitForTimeout(150);if(await p.locator('#next').count())await p.click('#next');await p.waitForTimeout(300);
  const fine=await p.locator('#panel').textContent();
  if(!/Verifica superata/.test(fine))fail('riepilogo senza «Verifica superata»');
  if(process.env.FOTO)await p.screenshot({path:`${process.env.FOTO}/cap${n}-${w}-fine.png`});
  if(errs.length)fail('errori: '+errs.join(' | '));
  else console.log(`  ✓ capitolo ${n} (${w})`);
  await p.close();
}}
await b.close();console.log(bad?`${bad} problemi`:'tutto a posto');process.exit(bad?1:0);
