/* Dati della Biblioteca, caricati una volta sola e tenuti in memoria tra una pagina e l'altra. */
import {store} from "../../core/store.js";
import {PARTITE,caricaDati} from "./partite.js";
import {sezioneDi,FUORI} from "./sezioni.js";
const url=f=>import.meta.env.BASE_URL+"dati/biblioteca/"+f;
const json=f=>fetch(url(f)).then(r=>r.ok?r.json():Promise.reject(r.status));
let base=null,posizioni=null;

/* Argomenti della Biblioteca (con .sez), anteprime e partite.
   Gli argomenti sulle epoche delle partite restano fuori dalla Biblioteca (D.A) ma si trovano in D.per: li usa l'area Partite. */
export function carica(){
  if(!base)base=Promise.all([json("argomenti.json"),json("anteprime.json").catch(()=>({arg:{},par:{}})),caricaDati(),json("fonti.json").catch(()=>null)]).then(([A,anteprime,,catalogo])=>{
    const per={};A.forEach(a=>{a.sez=sezioneDi(a);per[a.id]=a});
    const {fonti=[],percorsi={},letture={}}=catalogo||{};
    const fontiPerId=Object.fromEntries(fonti.map(f=>[f.id,f]));
    return {A:A.filter(a=>a.sez!==FUORI),per,anteprime,partite:PARTITE,fonti,fontiPerId,percorsi,letture};
  }).catch(e=>{base=null;throw e});
  return base;
}
export function caricaPosizioni(){
  if(!posizioni)posizioni=json("posizioni.json").then(X=>{const m={};X.forEach(x=>m[x.id]=x);return m}).catch(()=>{posizioni=null;return {}});
  return posizioni;
}

/* Progressi di studio: argomenti studiati, salvati e visti di recente. */
const lista=k=>store.get("biblioteca."+k,[]);
export const studiato=id=>lista("studiati").includes(id);
export const salvato=id=>lista("salvati").includes(id);
export const studiati=()=>lista("studiati");
export const salvati=()=>lista("salvati");
export const recenti=()=>lista("recenti");
export function alterna(k,id){const l=lista(k),i=l.indexOf(id);if(i<0)l.push(id);else l.splice(i,1);store.set("biblioteca."+k,l);return i<0}
export function visto(id){const l=lista("recenti").filter(x=>x!==id);l.unshift(id);store.set("biblioteca.recenti",l.slice(0,12))}
