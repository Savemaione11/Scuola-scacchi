/* Area «Scuola»: mappa del percorso e lezioni. Sotto-percorsi: #scuola/<unita>. */
import {store} from "../../core/store.js";
import {LEVELS,TRACKS} from "./curriculum.js";
import {startLesson} from "./lesson.js";

export function mount(el,ctx){
  if(ctx.sub==='inchiodatura'){startLesson(el);return}
  renderSchool(el);
}
export function unmount(){}

function renderSchool(app){
  const progress=store.get("scuola.progress",{done:[],reviews:{}});
  const done=progress.done.length, due=Object.values(progress.reviews).filter(r=>r<=Date.now()).length;
  let h=`<section class="hero"><div><div class="eyebrow">Il tuo percorso</div><h1>Dalla prima mossa al gioco da maestro</h1>
   <p class="lead">Sette livelli, ognuno fatto di unità brevi: teoria, esercizi guidati, partite storiche e verifica. Ciò che sbagli torna in ripasso al momento giusto.</p></div>
   <div class="stat"><div><b>${2+done}/${LEVELS.reduce((a,l)=>a+l.u.length,0)}</b><span>unità completate</span></div><div><b>${due}</b><span>ripassi di oggi</span></div></div></section>
   <div class="tracks" aria-label="Filoni">${TRACKS.map((t,i)=>`<span class="chip${i===0?' on':''}">${t}</span>`).join('')}</div>
   <div class="levels">`;
  LEVELS.forEach(l=>{
    h+=`<div class="level${l.n===2?' cur':''}"><div><div class="lv">Livello ${l.n}</div><h3>${l.t}</h3><p>${l.d}</p></div><div class="units">`;
    l.u.forEach(([name,st])=>{
      if(st==='live'){const d=progress.done.includes('inchiodatura');h+=`<a class="unit live" href="#scuola/inchiodatura"><span class="dot"></span>${name}<small>${d?'ripeti':'disponibile'}</small></a>`}
      else if(st===1)h+=`<span class="unit done"><span class="dot"></span>${name}</span>`;
      else h+=`<span class="unit soon" title="In preparazione"><span class="dot"></span>${name}</span>`;
    });
    h+='</div></div>';
  });
  h+=`</div><p class="src" style="margin-top:18px">Prototipo: è disponibile solo l'unità «L'inchiodatura». Le unità verdi sono segnate come completate a titolo d'esempio.</p>`;
  app.innerHTML=h;
}
