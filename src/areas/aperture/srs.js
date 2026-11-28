/* Ripetizione dilazionata a scatti (Leitner) per le mosse del repertorio.
   Stato di una carta: {s: scatto, d: scadenza in ms, l: errori}. */
export const GIORNI=[0,1,3,7,14,30,60,120];
const GG=86400000;

export const nuova=()=>({s:0,d:0,l:0});
export const scaduta=(c,ora=Date.now())=>!c||c.d<=ora;

export function esito(c,ok,ora=Date.now()){
  const x={...(c||nuova())};
  if(ok){x.s=Math.min(x.s+1,GIORNI.length-1);x.d=ora+GIORNI[x.s]*GG}
  else{x.s=0;x.l++;x.d=ora}
  return x;
}
/** Quanto è «sicura» una carta, da 0 a 1 (per le barre di padronanza). */
export const padronanza=c=>c?c.s/(GIORNI.length-1):0;
export function prossimaScadenza(carte,ora=Date.now()){
  const f=carte.filter(c=>c&&c.d>ora).map(c=>c.d);
  return f.length?Math.min(...f):null;
}
