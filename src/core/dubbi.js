/* Domande e risposte: una raccolta di dubbi scacchistici comuni, ognuno con più modi di chiederlo, una risposta breve
   scritta apposta e i rimandi alle voci della Biblioteca (public/dati/biblioteca/dubbi.json: {d:[domande], r:risposta, v:[id voci]}).
   La ricerca confronta le parole cercate con quelle di ogni formulazione e sceglie la più vicina. Tutto in locale, senza rete. */
import {parole} from "./parole.js";

let dati=null,PESO=()=>1;
export function caricaDubbi(){
  if(!dati)dati=fetch((import.meta.env?.BASE_URL||"/")+"dati/biblioteca/dubbi.json").then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})
    .then(D=>{const R=D.map((x,i)=>({...x,i,f:x.d.map(q=>parole(q))}));
      /* peso di ogni radice: le parole rare («Lucena», «francese») contano più di quelle comuni («gioco», «contro») */
      const df=new Map();let n=0;for(const x of R)for(const F of x.f){n++;for(const r of new Set(F.map(t=>t[0])))df.set(r,(df.get(r)||0)+1)}
      PESO=r=>Math.log(1+n/((df.get(r)||0)+1));
      return R})
    .catch(e=>{dati=null;throw e});
  return dati;
}

/* quanto una parola cercata (con i suoi sinonimi) somiglia a una parola della domanda */
function vicino(alt,toks){
  let b=0;
  for(const t of toks){const r=t[0];
    if(alt[0]===r)return 1;
    if(alt.includes(r)||t.includes(alt[0]))b=Math.max(b,.85);
    else if(alt[0].length>=4&&r.length>=4&&(alt[0].startsWith(r)||r.startsWith(alt[0])))b=Math.max(b,.8);
  }
  return b;
}
/* somiglianza tra la ricerca e una formulazione: quante parole hanno in comune, rispetto a quante ne hanno in tutto */
function somiglia(Q,F){
  if(!Q.length||!F.length)return 0;
  let m=0,mq=0;for(const alt of Q){const w=PESO(alt[0]);m+=w*vicino(alt,F);mq+=w}
  let c=0,cq=0;for(const t of F){const w=PESO(t[0]);c+=w*vicino(t,Q);cq+=w}
  return (m+c)/(mq+cq);
}

/* Restituisce {migliore, punti, simili:[…]}: migliore è la domanda più vicina, simili altre domande vicine da proporre. */
export async function trovaDubbio(testo){
  const Q=parole(testo);if(!Q.length)return null;
  const D=await caricaDubbi();
  const tutti=D.map(x=>{let p=0,q=x.d[0];x.f.forEach((F,k)=>{const s=somiglia(Q,F);if(s>p){p=s;q=x.d[k]}});return {x,p,q}})
    .filter(o=>o.p>0).sort((a,b)=>b.p-a.p);
  if(!tutti.length)return {migliore:null,punti:0,simili:[]};
  const [m,...resto]=tutti;
  return {migliore:m.x,punti:m.p,simili:resto.filter(o=>o.p>=.45).slice(0,3).map(o=>o.x.d[0])};
}
/* soglia: sopra, la risposta è quella giusta; sotto, si dice che non c'è una risposta precisa */
export const SICURA=.72;
/* una ricerca «sembra una domanda» se ha più parole o un punto interrogativo: solo allora si avvisa quando manca la risposta */
export const domanda=t=>/\?/.test(t)||String(t).trim().split(/\s+/).length>=3;
