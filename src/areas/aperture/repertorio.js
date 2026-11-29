/* Repertorio personale: linee salvate nel browser. Una linea è una sequenza di mosse (SAN inglese) per un colore.
   Regola: per ogni posizione in cui tocca all'utente c'è una sola mossa del repertorio. */
import {Chess} from "chess.js";
import {store} from "../../core/store.js";
import {seguiti,nodo} from "./catalogo.js";

const K="aperture.repertorio";
const epdDi=g=>g.fen().split(" ").slice(0,4).join(" ");

export const leggi=()=>store.get(K,{v:1,linee:[]});
export const salva=r=>store.set(K,r);

/** Le mosse dell'utente lungo una linea: [{epd, fen, san, ply}] */
export function mosseUtente(linea){
  const g=new Chess(),out=[],mio=linea.colore==="w"?0:1;
  linea.mosse.forEach((san,ply)=>{
    if(ply%2===mio)out.push({epd:epdDi(g),fen:g.fen(),san,ply});
    g.move(san);
  });
  return out;
}

const prefisso=(a,b)=>a.length<=b.length&&a.every((s,i)=>b[i]===s);

/** Linee già nel repertorio in conflitto con quella proposta (stessa posizione, altra mossa). */
export function conflitti(rep,colore,mosse){
  const nuove=mosseUtente({colore,mosse});
  return rep.linee.filter(l=>l.colore===colore&&mosseUtente(l).some(m=>nuove.some(n=>n.epd===m.epd&&n.san!==m.san)));
}

/** Aggiunge una linea. Ritorna {stato:"aggiunta"|"gia"|"conflitto", conflitti?}. */
export function aggiungi(rep,{colore,mosse,nome},{sostituisci=false}={}){
  if(!mosse.length)return {stato:"vuota"};
  if(rep.linee.some(l=>l.colore===colore&&prefisso(mosse,l.mosse)))return {stato:"gia"};
  const cf=conflitti(rep,colore,mosse);
  if(cf.length&&!sostituisci)return {stato:"conflitto",conflitti:cf};
  const via=new Set(cf.map(l=>l.id));
  // una linea più corta della nuova, con le stesse mosse, viene assorbita
  rep.linee.forEach(l=>{if(l.colore===colore&&prefisso(l.mosse,mosse))via.add(l.id)});
  rep.linee=rep.linee.filter(l=>!via.has(l.id));
  rep.linee.push({id:"l"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),colore,mosse,nome:nome||""});
  return {stato:"aggiunta",rimosse:via.size};
}
export function rimuovi(rep,id){rep.linee=rep.linee.filter(l=>l.id!==id)}

/** Risposta già scelta dall'utente dopo `mosse` (se una sua linea passa da lì), o null. */
export function rispostaSalvata(rep,colore,mosse){
  const l=rep.linee.find(x=>x.colore===colore&&x.mosse.length>mosse.length&&prefisso(mosse,x.mosse));
  return l?l.mosse[mosse.length]:null;
}

/** Una deviazione dell'avversario lungo la linea: dove l'avversario potrebbe giocare un'altra mossa nota del catalogo
    e l'utente non ha già una risposta salvata. Ritorna {ply, san} o null. */
export function deviazione(cat,rep,linea,rnd=Math.random){
  const mio=linea.colore==="w"?0:1,cand=[];
  for(let ply=0;ply<linea.mosse.length;ply++){
    if(ply%2===mio)continue;
    const pre=linea.mosse.slice(0,ply);
    const alt=seguiti(cat,pre).filter(f=>f.san!==linea.mosse[ply]&&rispostaSalvata(rep,linea.colore,[...pre,f.san])===null).slice(0,3);
    if(alt.length)cand.push({ply,alt});
  }
  if(!cand.length)return null;
  const c=cand[Math.floor(rnd()*cand.length)];
  return {ply:c.ply,san:c.alt[Math.floor(rnd()*c.alt.length)].san};
}

/** Tutte le carte (una per mossa dell'utente) del repertorio, senza duplicati per posizione. */
export function carte(rep){
  const m=new Map();
  for(const l of rep.linee)for(const x of mosseUtente(l)){
    const k=l.colore+"|"+x.epd;
    if(!m.has(k))m.set(k,{chiave:k,colore:l.colore,...x,linee:[l.id]});else m.get(k).linee.push(l.id);
  }
  return [...m.values()];
}

/** Genera linee per una famiglia di aperture dal catalogo.
    Alle mosse dell'utente sceglie la continuazione più ricca di teoria; per l'avversario ne tiene fino a `largo`. */
export function generaLinee(cat,famiglia,colore,{profondita=10,largo=3}={}){
  const voce=cat.voci.filter(v=>v.it.split(": ")[0]===famiglia).sort((a,b)=>a.mosse.length-b.mosse.length)[0];
  if(!voce)return [];
  const out=[],mio=colore==="w"?0:1;
  const radice=voce.mosse;
  (function scendi(mosse){
    const n=nodo(cat,mosse);
    const fig=seguiti(cat,mosse);
    if(mosse.length>=profondita||!fig.length){if(mosse.length>radice.length)out.push(mosse);return}
    const scelte=mosse.length%2===mio?fig.slice(0,1):fig.slice(0,largo);
    for(const f of scelte)scendi([...mosse,f.san]);
    if(!n)return;
  })(radice);
  // la linea deve finire con una mossa dell'avversario o dell'utente: va bene entrambe
  return out;
}
