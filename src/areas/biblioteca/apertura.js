/* Voci della Biblioteca sulle aperture: in fondo al testo, «In pratica» con perché sceglierla, punti di forza e deboli
   e le linee da conoscere (principale, varianti, trappole), ognuna da aprire in Esplora o da aggiungere ai preferiti.
   I dati sono quelli delle vecchie schede dell'Allenamento (public/dati/aperture/schede.json). */
import {it} from "../../core/notation.js";
import * as R from "../aperture/repertorio.js";
import {aggiungiPreferito,colDi} from "../aperture/index.js";
import "../aperture/aperture.css";

const BASE=import.meta.env.BASE_URL;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let cache=null;
export function caricaSchede(){
  if(!cache)cache=fetch(BASE+"dati/aperture/schede.json").then(r=>r.json()).catch(e=>{cache=null;throw e});
  return cache;
}
export async function schedaDi(id){try{const sc=await caricaSchede();return {s:sc.schede.find(x=>x.id===id)||null,tutte:sc.schede}}catch(e){return {s:null,tutte:[]}}}
const testoMosse=mosse=>mosse.map((s,i)=>(i%2===0?`${i/2+1}.`:"")+it(s)).join(" ");
export const linkEsplora=m=>"#aperture/esplora/"+m.split(" ").join(",");

const STELLA=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2 6.3 20.3l1.2-6.4L2.8 9.5l6.4-.8z"/></svg>`;

/** HTML del blocco «In pratica» per la scheda s (titolo con id per l'indice della voce). */
export function htmlInPratica(s,tutte){
  const lista=v=>`<ul>${v.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
  const linee=[{t:"Linea principale",m:s.m},...s.varianti.map(v=>({...v,k:"Variante"})),...s.trappole.map(v=>({...v,k:"Trappola"}))];
  const figlie=tutte.filter(x=>x.approfondisce===s.id);
  return `<h2 class="bk-sh" id="in-pratica">In pratica</h2>
   ${s.perche?`<p>${esc(s.perche)}</p>`:""}
   <div class="bk-ap-per"><b>Per chi è.</b> ${esc(s.per)}</div>
   ${s.forza?`<div class="ap-pro bk-ap-pro"><div class="pro"><h3>Punti di forza</h3>${lista(s.forza)}</div><div class="contro"><h3>Punti deboli</h3>${lista(s.deboli)}</div></div>`:""}
   <h3 class="bk-ap-h">Le linee da conoscere</h3>
   <div class="bk-ap-linee">${linee.map((v,i)=>`<div class="bk-ap-l" data-i="${i}">
     <div class="t"><b>${esc(v.t)}${v.k==="Trappola"?`<i class="bk-ap-tag">Trappola</i>`:""}</b><span class="ap-cm">${testoMosse(v.m.split(" "))}</span>${v.d?`<span class="d">${esc(v.d)}</span>`:""}</div>
     <div class="a"><a class="btn" href="${linkEsplora(v.m)}">Esplora</a><button type="button" class="ap-stella" data-i="${i}" aria-pressed="false" aria-label="Aggiungi ai preferiti" title="Aggiungi ai preferiti">${STELLA}</button></div>
     <div class="fbw"></div></div>`).join("")}</div>
   <p class="bk-ap-nota">La stella mette la linea nei tuoi <a href="#biblioteca/preferiti">preferiti</a>: poi la ripassi mossa per mossa. In Esplora la segui sulla scacchiera, con una spiegazione per ogni mossa della linea principale.</p>
   ${figlie.length?`<p class="bk-ap-nota">Per approfondire: ${figlie.map(x=>`<a href="#biblioteca/a/ap-${x.id}">${esc(x.t)}</a>`).join(", ")}.</p>`:""}
   ${s.approfondisce?`<p class="bk-ap-nota">Fa parte di: <a href="#biblioteca/a/ap-${s.approfondisce}">${esc((tutte.find(x=>x.id===s.approfondisce)||{}).t||"")}</a>.</p>`:""}
   ${s.celebri?`<p class="bk-ap-nota">${esc(s.celebri)}</p>`:""}`;
}

/** Collega le stelle dei preferiti del blocco «In pratica». */
export function collegaInPratica(root,s){
  const linee=[{t:"",m:s.m},...s.varianti,...s.trappole],col=colDi(s);
  const nome=v=>s.t+(v.t?": "+v.t:"");
  const dentro=m=>R.leggi().linee.filter(l=>l.colore===col&&m.every((x,i)=>l.mosse[i]===x));
  const agg=b=>{const m=linee[+b.dataset.i].m.split(" "),on=dentro(m).length>0;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);
    const t=on?"Togli dai preferiti":"Aggiungi ai preferiti";b.setAttribute("aria-label",t);b.title=t};
  root.querySelectorAll(".bk-ap-l .ap-stella").forEach(b=>{agg(b);b.onclick=()=>{
    const v=linee[+b.dataset.i],m=v.m.split(" "),fb=b.closest(".bk-ap-l").querySelector(".fbw"),gia=dentro(m);
    if(gia.length){const rep=R.leggi();gia.forEach(l=>R.rimuovi(rep,l.id));R.salva(rep);fb.innerHTML=`<div class="fb info">Tolta dai preferiti.</div>`}
    else aggiungiPreferito(fb,col,m,nome(v));
    root.querySelectorAll(".bk-ap-l .ap-stella").forEach(agg)}});
}
