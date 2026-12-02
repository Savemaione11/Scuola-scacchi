/* Dati della Biblioteca, caricati una volta sola e tenuti in memoria tra una pagina e l'altra. */
import {store} from "../../core/store.js";
import {PARTITE,caricaDati} from "./partite.js";
import {sezioneDi,FUORI} from "./sezioni.js";
const url=f=>import.meta.env.BASE_URL+"dati/biblioteca/"+f;
const json=f=>fetch(url(f)).then(r=>r.ok?r.json():Promise.reject(r.status));
let base=null,posizioni=null;

/* Argomenti della Biblioteca (con .sez), anteprime e partite.
   Gli argomenti sulle epoche delle partite restano fuori dalla Biblioteca (D.A) ma si trovano in D.per: li usa l'area Partite. */
/* dati già letti (all'avvio o alla visita prima): la pagina si disegna subito, senza attese */
let pronti=null;
export const giaPronti=()=>pronti;
export function carica(){
  if(!base)base=Promise.all([json("argomenti.json"),json("anteprime.json").catch(()=>({arg:{},par:{}})),caricaDati(),json("ordine.json").catch(()=>({})),json("novita.json").catch(()=>[])]).then(([A,anteprime,,ordine,novita])=>{
    const per={};A.forEach(a=>{a.sez=sezioneDi(a);per[a.id]=a});
    ordina(A,per,ordine);
    const nuove=(Array.isArray(novita)?novita:[]).map(n=>per[n.id]).filter(a=>a&&a.sez!==FUORI);
    return (pronti={A:A.filter(a=>a.sez!==FUORI),per,anteprime,partite:PARTITE,nuove});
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

/* Ordine di studio dentro ogni sezione: dal livello più basso al più alto; a parità di livello i prerequisiti
   vengono prima di ciò che li richiede, altrimenti vale l'ordine del file. Assegna a.num (1, 2, 3 …) nella sezione. */
function ordina(A,per,ordine={}){
  const gruppi={};
  A.forEach(a=>{(gruppi[a.sez]=gruppi[a.sez]||[]).push(a)});
  for(const sez in gruppi){
    const g=gruppi[sez],fatto=new Set(),out=[];
    /* ordine scelto a mano (ordine.json): prima gli argomenti elencati, nell'ordine indicato */
    (ordine[sez]||[]).map(id=>per[id]).filter(a=>a&&a.sez===sez).forEach(a=>{if(!fatto.has(a.id)){fatto.add(a.id);out.push(a)}});
    const visita=a=>{
      if(fatto.has(a.id))return;fatto.add(a.id);
      (a.prerequisiti||[]).map(id=>per[id]).filter(b=>b&&b.sez===sez&&b.livello<=a.livello).sort((x,y)=>x.livello-y.livello).forEach(visita);
      out.push(a);
    };
    [...g].sort((x,y)=>x.livello-y.livello).forEach(visita);
    out.forEach((a,i)=>{a.num=i+1});
  }
}

/* Novità: le voci nuove (public/dati/biblioteca/novita.json, la più recente per prima). Chi chiude il riquadro le segna come viste. */
export const novitaViste=()=>lista("novitaViste");
export const segnaNovitaViste=ids=>store.set("biblioteca.novitaViste",[...new Set([...novitaViste(),...ids])]);
