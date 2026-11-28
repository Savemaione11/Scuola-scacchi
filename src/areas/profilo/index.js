/* Area «Progressi»: livello generale, livello per tema, unità completate e ripassi in scadenza. Solo dati locali. */
import "./profilo.css";
import {store} from "../../core/store.js";
import {TEMI,debolezze} from "../allenamento/profilo.js";
import {leggiProfilo,leggiCarte} from "../allenamento/archivio.js";
import {TUTTE,LEVELS} from "../scuola/curriculum.js";
import {disponibile} from "../scuola/lessons/index.js";

const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const giorni=ms=>{const d=Math.ceil((ms-Date.now())/864e5);return d<=0?"da ripassare ora":d===1?"domani":`tra ${d} giorni`};

export function mount(el){
  const p=leggiProfilo(),carte=leggiCarte();
  const pr=store.get("scuola.progress",{done:[],reviews:{}});
  const fatte=pr.done||[];
  const disp=TUTTE.filter(u=>disponibile(u.id));
  const provati=Object.entries(p.temi).filter(([,v])=>v.n>0).sort((a,b)=>b[1].r-a[1].r);
  const deboli=debolezze(p,provati.map(([t])=>t)).filter(d=>d.n>=3&&d.dist>30).slice(0,4);
  const scad=fatte.map(id=>[id,(carte["u:"+id]||{}).scad||pr.reviews[id]]).filter(([,s])=>s).sort((a,b)=>a[1]-b[1]).slice(0,5);
  const nome=id=>(TUTTE.find(u=>u.id===id)||{nome:id}).nome;
  const storia=(p.storia||[]).slice(-60).map(x=>x[1]);
  const spark=()=>{if(storia.length<2)return"";const mn=Math.min(...storia),mx=Math.max(...storia),h=mx-mn||1;
    const pts=storia.map((v,i)=>`${(i/(storia.length-1)*200).toFixed(1)},${(36-(v-mn)/h*32).toFixed(1)}`).join(" ");
    return `<svg viewBox="0 0 200 40" class="pr-spark" role="img" aria-label="Andamento del punteggio"><polyline points="${pts}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/></svg>`};
  el.innerHTML=`<section class="area prog"><div class="eyebrow">Progressi</div><h1>Il tuo percorso</h1>
   <p class="lead">Quello che hai imparato, quello che va rinforzato e i ripassi in programma. Tutto resta sul tuo dispositivo.</p>
   <details class="info"><summary>Come leggere i numeri</summary><div><p>Il <b>punteggio</b> è una stima della tua forza negli esercizi: sale quando risolvi puzzle difficili, scende quando sbagli quelli facili. Parte da circa 1000.</p><p>Il <b>livello per tema</b> dice dove vai forte e dove no. I temi <b>da rinforzare</b> sono quelli sotto la tua media.</p></div></details>
   <div class="pr-grid">
    <div class="pr-card"><b>${Math.round(p.gen.r)}</b><span>punteggio generale${p.gen.n?` · ${p.gen.n} esercizi`:" · inizia ad allenarti per calcolarlo"}</span>${spark()}</div>
    <div class="pr-card"><b>${fatte.length}/${disp.length}</b><span>unità della Scuola completate</span></div>
   </div>
   <h2>Livello per tema</h2>
   ${provati.length?`<div class="pr-bars">${provati.slice(0,12).map(([t,v])=>`<div class="pr-bar"><span>${esc(TEMI[t]||t)}</span><i style="--w:${Math.max(4,Math.min(100,(v.r-600)/12))}%"></i><em>${Math.round(v.r)}</em></div>`).join("")}</div>`
     :`<p class="muted">Ancora nessun tema valutato. <a href="#allenamento">Fai qualche esercizio</a> e il livello per tema comparirà qui.</p>`}
   ${deboli.length?`<h2>Da rinforzare</h2><div class="pr-chips">${deboli.map(d=>`<a class="pr-chip" href="#allenamento">${esc(d.nome)} <em>${d.r}</em></a>`).join("")}</div>`:""}
   <h2>Prossimi ripassi</h2>
   ${scad.length?`<ul class="pr-rip">${scad.map(([id,s])=>`<li><a href="#scuola/${id}">${esc(nome(id))}</a><span>${giorni(s)}</span></li>`).join("")}</ul>`
     :`<p class="muted">Completa un'unità della <a href="#scuola">Scuola</a> e i ripassi verranno programmati da soli.</p>`}
   <h2>Percorso per livelli</h2>
   <div class="pr-lvls">${LEVELS.map(l=>{const tot=l.u.filter(([,id])=>disponibile(id)).length,ok=l.u.filter(([,id])=>fatte.includes(id)).length;
     return `<div class="pr-lv"><b>Livello ${l.n} · ${esc(l.t)}</b><div class="pr-meter"><i style="width:${tot?ok/tot*100:0}%"></i></div><span>${ok}/${tot}</span></div>`}).join("")}</div>
  </section>`;
}
export function unmount(){}
