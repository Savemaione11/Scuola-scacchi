/* Tema chiaro / scuro / come il dispositivo. Chiave «profilo.tema» (si salva con i progressi). */
import {store} from "./store.js";
export const TEMI=[["chiaro","Chiaro"],["scuro","Scuro"],["auto","Come il dispositivo"]];
const mq=typeof matchMedia==="function"?matchMedia("(prefers-color-scheme: dark)"):null;
export const temaScelto=()=>{const v=store.get("profilo.tema","chiaro");return TEMI.some(t=>t[0]===v)?v:"chiaro"};
export const scuroAttivo=()=>{const v=temaScelto();return v==="scuro"||(v==="auto"&&!!mq&&mq.matches)};
const LUNA=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>`;
const SOLE=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>`;
export const tastoHtml=()=>{const s=scuroAttivo();return `${s?SOLE:LUNA}<span>${s?"Tema chiaro":"Tema scuro"}</span>`};
export function applicaScuro(){
  const s=scuroAttivo(),h=document.documentElement;
  if(s)h.dataset.scuro="";else delete h.dataset.scuro;
  const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=s?"#1d1a16":"#e2dbcc";
  document.querySelectorAll(".scuro-t").forEach(b=>{b.innerHTML=tastoHtml();b.setAttribute("aria-pressed",String(s))});
  document.dispatchEvent(new CustomEvent("tema-cambiato"));
}
export function impostaTema(v){store.set("profilo.tema",v);applicaScuro()}
/* il tasto rapido passa da chiaro a scuro e viceversa (lascia «come il dispositivo» se coincide) */
export function scambiaTema(){impostaTema(scuroAttivo()?"chiaro":"scuro")}
if(mq&&mq.addEventListener)mq.addEventListener("change",()=>{if(temaScelto()==="auto")applicaScuro()});
