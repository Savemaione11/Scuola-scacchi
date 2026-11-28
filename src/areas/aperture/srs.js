/* Ripasso dilazionato delle mosse del repertorio: usa lo stesso FSRS del resto dell'app (area Allenamento).
   Una carta nuova è null; le carte salvate con il vecchio schema a scatti (senza «scad») ripartono da zero. */
import {nuova as nuovaFsrs,esito as esitoFsrs,scaduta as scadutaFsrs} from "../allenamento/api.js";

export const valida=c=>c&&typeof c.scad==="number"?c:null;
export const nuova=nuovaFsrs;
export const scaduta=(c,ora=Date.now())=>scadutaFsrs(valida(c),ora);
export const esito=(c,ok,ora=Date.now())=>esitoFsrs(valida(c),ok,ora);
/** Quanto è «sicura» una carta, da 0 a 1: stabilità di 90 giorni = piena padronanza. */
export const padronanza=c=>{c=valida(c);return c?Math.min(1,Math.log(1+c.s)/Math.log(91)):0};
export function prossimaScadenza(carte,ora=Date.now()){
  const f=carte.map(valida).filter(c=>c&&c.scad>ora).map(c=>c.scad);
  return f.length?Math.min(...f):null;
}
