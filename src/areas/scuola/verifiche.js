/* Verifica di fine capitolo: un test «sul campo» con posizioni nuove, mai viste nelle lezioni.
   Le domande stanno in campo.json, divise per lezione (posizioni da partite vere, controllate con Stockfish:
   le genera tools/scuola/verifiche-campo.mjs). Se un capitolo non ne ha, si usano le verifiche delle sue lezioni.
   Superarla sblocca il capitolo dopo; gli errori fanno tornare le lezioni interessate nel ripasso dilazionato.
   Dati: chiave «scuola.verifiche» = { <numeroCapitolo>: { ok, punti, su, data } }. */
import {store} from "../../core/store.js";
import {CAPITOLI} from "./curriculum.js";
import {disponibile,carica} from "./lessons/index.js";

export const QUESTE=10;      // domande al massimo per verifica
export const SOGLIA=0.7;     // quota di risposte giuste al primo tentativo per superarla
const CHIAVE="scuola.verifiche";

export const leggi=()=>store.get(CHIAVE,{});
export const capitolo=n=>CAPITOLI.find(c=>c.n===+n)||null;
export const lezioniDisponibili=c=>c.u.filter(([,id])=>disponibile(id));
export const haVerifica=c=>!!c&&lezioniDisponibili(c).length>0;
export const superata=c=>!haVerifica(c)||!!(leggi()[c.n]&&leggi()[c.n].ok);
export const completo=(c,progress)=>haVerifica(c)&&lezioniDisponibili(c).every(([,id])=>progress.done.includes(id));
/* Un capitolo è aperto se è il primo, se è stata superata la verifica del precedente,
   o se hai già svolto lezioni al suo interno (chi aveva già iniziato non perde l'accesso). */
export function sbloccato(c,progress){
  if(c.n===1)return true;
  const prec=CAPITOLI.find(x=>x.n===c.n-1);
  return !prec||superata(prec)||c.u.some(([,id])=>progress.done.includes(id));
}
/* prima verifica «matura»: capitolo aperto, tutte le lezioni disponibili fatte, verifica non ancora superata */
export function verificaPronta(progress){
  const c=CAPITOLI.find(c=>sbloccato(c,progress)&&completo(c,progress)&&!superata(c));
  return c?{cap:c.n,titolo:'Verifica del capitolo '+c.n,capitolo:c.t,id:'verifica-'+c.n}:null;
}
export function registra(n,punti,su){
  const v=leggi(),ok=punti>=Math.ceil(su*SOGLIA);
  const prima=v[n];
  v[n]={ok:ok||!!(prima&&prima.ok),punti:Math.max(punti,prima?prima.punti:0),su:prima&&prima.punti>punti?prima.su:su,data:new Date().toISOString().slice(0,10)};
  store.set(CHIAVE,v);
  return ok;
}
const mescola=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* Compone l'unità-verifica: oggetto nello stesso formato delle lezioni, con una sola prova e il riepilogo. */
export async function componi(n){
  const c=capitolo(n);
  if(!haVerifica(c))return null;
  const per=[];
  let campo={};try{campo=(await import('./campo.json')).default}catch(e){}
  const nuove=lezioniDisponibili(c).some(([,id])=>campo[id]&&campo[id].length);
  for(const [nome,id] of lezioniDisponibili(c)){
    const u=await carica(id);if(!u)continue;
    const v=nuove?{items:campo[id]||[]}:(u.passi||[]).find(p=>p.type==='verify');if(!v||!v.items.length)continue;
    per.push({id,nome,temi:u.temi||[],items:mescola(v.items)});
  }
  const scelte=[];
  for(let giro=0;scelte.length<QUESTE&&per.some(l=>giro<l.items.length);giro++)
    for(const l of mescola(per))if(giro<l.items.length&&scelte.length<QUESTE)scelte.push({...l.items[giro],_lez:l.id});
  scelte.sort((a,b)=>per.findIndex(l=>l.id===a._lez)-per.findIndex(l=>l.id===b._lez));
  return {id:'verifica-'+n,titolo:'Verifica del capitolo '+n+': '+c.t,temi:[],
    verifica:{cap:n,lezioni:Object.fromEntries(per.map(l=>[l.id,{nome:l.nome,temi:l.temi}]))},
    passi:[{kind:'Verifica',title:'Verifica di fine capitolo',type:'verify',items:scelte},{kind:'Fine',title:'Risultato',type:'summary'}]};
}
