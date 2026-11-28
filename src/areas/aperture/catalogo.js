/* Catalogo delle aperture: albero delle mosse costruito da eco.json (CC0, lichess-org/chess-openings). */
import {Chess} from "chess.js";

const BASE=import.meta.env?.BASE_URL||"/";
let cache=null;

export async function caricaCatalogo(carica=u=>fetch(u).then(r=>r.json())){
  if(cache)return cache;
  const [eco,idee]=await Promise.all([carica(BASE+"dati/aperture/eco.json"),carica(BASE+"dati/aperture/idee.json")]);
  cache=costruisci(eco,idee);
  return cache;
}

/** Costruisce l'albero a partire dai dati già letti (usato anche dai test). */
export function costruisci(eco,idee){
  const voci=eco.voci.map(([codice,en,it,m,epd])=>({codice,en,it,mosse:m.split(" "),epd}));
  const radice={c:new Map(),n:0,e:null};
  const perEpd=new Map();
  voci.forEach((v,i)=>{
    let nodo=radice;nodo.n++;
    for(const s of v.mosse){
      if(!nodo.c.has(s))nodo.c.set(s,{c:new Map(),n:0,e:null});
      nodo=nodo.c.get(s);nodo.n++;
    }
    if(nodo.e===null)nodo.e=i;
    if(!perEpd.has(v.epd))perEpd.set(v.epd,i);
  });
  const ideeLista=(idee||[]).map(x=>({...x,k:x.m.split(" ")}));
  return {voci,radice,perEpd,idee:ideeLista};
}

export function nodo(cat,mosse){
  let n=cat.radice;
  for(const s of mosse){n=n.c.get(s);if(!n)return null}
  return n;
}

/** Nome dell'apertura per la posizione raggiunta: prima per posizione (trasposizioni), poi risalendo l'albero. */
export function nomePosizione(cat,mosse,epd){
  if(epd&&cat.perEpd.has(epd))return cat.voci[cat.perEpd.get(epd)];
  for(let k=mosse.length;k>=0;k--){
    const n=nodo(cat,mosse.slice(0,k));
    if(n&&n.e!==null)return cat.voci[n.e];
  }
  return null;
}

/** Mosse successive note, ordinate per ricchezza della teoria nel catalogo. */
export function seguiti(cat,mosse){
  const n=nodo(cat,mosse);
  if(!n)return [];
  return [...n.c.entries()].map(([san,f])=>({san,n:f.n,nodo:f})).sort((a,b)=>b.n-a.n||a.san.localeCompare(b.san));
}

/** La scheda di idee più specifica che inizia come la linea corrente. */
export function ideaPer(cat,mosse){
  let best=null;
  for(const x of cat.idee){
    if(x.k.length<=mosse.length&&x.k.every((s,i)=>mosse[i]===s)&&(!best||x.k.length>best.k.length))best=x;
  }
  return best;
}

const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
export function cerca(cat,testo,max=12){
  const q=norm(testo).trim().split(/\s+/).filter(Boolean);
  if(!q.length)return [];
  const out=[];
  for(const v of cat.voci){
    const h=norm(v.it+" "+v.en+" "+v.codice);
    if(q.every(w=>h.includes(w)))out.push(v);
  }
  // prima le voci più corte (più generali)
  const inizio=v=>norm(v.it).startsWith(q[0])||norm(v.en).startsWith(q[0])?0:1;
  return out.sort((a,b)=>inizio(a)-inizio(b)||a.mosse.length-b.mosse.length).slice(0,max);
}

/** Famiglie principali (prima dei «:»), con il numero di linee nel catalogo. */
export function famiglie(cat,min=12){
  const m=new Map();
  for(const v of cat.voci){
    const f=v.it.split(": ")[0];
    const x=m.get(f)||{nome:f,n:0,primo:v};
    x.n++;if(v.mosse.length<x.primo.mosse.length)x.primo=v;m.set(f,x);
  }
  return [...m.values()].filter(x=>x.n>=min).sort((a,b)=>a.nome.localeCompare(b.nome,"it"));
}

export function epdDi(mosse){
  const g=new Chess();
  for(const s of mosse)g.move(s);
  return g.fen().split(" ").slice(0,4).join(" ");
}

/** La scheda dell'apertura più specifica che inizia come la linea corrente (richiede cat.schede). */
export function schedaPer(cat,mosse){
  let best=null;
  for(const x of cat.schede||[]){
    const k=x.m.split(" ");
    if(k.length<=mosse.length&&k.every((s,i)=>mosse[i]===s)&&(!best||k.length>best.k.length))best={...x,k};
  }
  return best;
}
export const ECO={
  A:"Aperture di fianco e partite di pedone di Donna fuori dagli schemi (1.c4, 1.Cf3, 1.f4…).",
  B:"Difese semiaperte contro 1.e4: Siciliana, Caro-Kann, Pirc, Alekhine…",
  C:"Partite aperte (1.e4 e5) e Difesa Francese.",
  D:"Aperture chiuse e semichiuse con 1.d4 d5: Gambetto di Donna, Slava, Grünfeld…",
  E:"Difese indiane: Nimzo-Indiana, Indiana di Re, Indiana di Donna…"
};
