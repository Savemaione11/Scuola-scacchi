/* Aspetto scelto in Profilo › Impostazioni › Scacchiera e pezzi: colori della scacchiera, set di pezzi, immagine del profilo.
   Scacchiera e pezzi valgono per tutte le scacchiere dell'app (anche miniature e diagrammi) e si salvano
   con i progressi (chiavi «profilo.*»). La foto del profilo resta SOLO su questo dispositivo
   (chiave «dispositivo.foto»: non entra nei salvataggi né nel salvataggio automatico). */
import {store} from "./store.js";
import {pezzoUrl,rileggiPezzi,setPezzi,SET_PEZZI} from "./pezzi.js";
import {lum,contorno,siVede} from "./contrasti.js";
import LUCE from "./pezzi-luce.json";
import {TIMBRO_GRUPPO,TIMBRO_ID} from "./timbri.js";

/* Scacchiere. Quelle «di materiale» hanno una trama vera (public/scacchiere/<id>-l.jpg e -d.jpg,
   disegnate da strumenti/scacchiere.py): ogni casa ne mostra un pezzo diverso, come su una scacchiera vera.
   I due colori sono la tinta media della trama: servono per coordinate, miniature e mentre la trama si carica.
   [id, nome, casa chiara, casa scura, gruppo, trama?] */
export const SCACCHIERE=[
  ["acero","Acero e noce","#e8cc9e","#8c5f39","Legno",1],
  ["ciliegio","Ciliegio","#e9c8a0","#954b33","Legno",1],
  ["rovere","Rovere","#d7b985","#966e3f","Legno",1],
  ["palissandro","Bosso e palissandro","#e3c592","#68301f","Legno",1],
  ["ebano","Avorio ed ebano","#f1e6cd","#573b28","Legno",1],
  ["marmo","Marmo bianco e nero","#e7e5df","#313133","Marmo",1],
  ["marmoverde","Marmo verde","#e4e2d9","#315848","Marmo",1],
  ["marmorosa","Marmo rosso","#ebd3c7","#7e3e36","Marmo",1],
  ["ardesia","Ardesia","#b5bbbf","#48515a","Pietra",1],
  ["granito","Granito","#d1cdc8","#64605d","Pietra",1],
  ["travertino","Travertino","#e6dabf","#b39a75","Pietra",1],
  ["cristallo","Cristallo","#dae4ea","#42555e","Vetro e metallo",1],
  ["metallo","Argento e bronzo","#bec3c8","#7a5b3a","Vetro e metallo",1],
  ["torneo","Vinile da torneo","#ededd1","#759555","Panno e vinile",1],
  ["biliardo","Panno verde","#dee7d5","#2e6a44","Panno e vinile",1],
  ["panno","Panno blu","#dfe6ea","#4b79a1","Panno e vinile",1],
  ["napoli","Napoli","#f5f7f8","#11a3db","Calcio",1],
  ["roma","Roma","#f1bf43","#911f2f","Calcio",1],
  ["juve","Juve","#f2f2f2","#1b1b1b","Calcio",1],
  ["milan","Milan","#e6231a","#171717","Calcio",1],
  ["inter","Inter","#0971b9","#161616","Calcio",1],
  ["libro","Libro","#fbfaf6","#b3b2b0","Carta",1],
  ["pergamena","Pergamena","#eee0c0","#bba88a","Carta",1],
  ["legno","Classica","#f0d9b5","#b58863","Tinta unita"],
  ["blu","Blu","#dee3e6","#8ca2ad","Tinta unita"],
  ["notte","Notte","#a7b2c0","#4b5668","Tinta unita"],
  ["viola","Viola","#eae2f3","#8e75af","Tinta unita"],
  ["corallo","Corallo","#f6ded6","#cb8975","Tinta unita"],
  ["contrasto","Alto contrasto","#f7f7f7","#4f4f4f","Tinta unita"],
];
const SC=Object.fromEntries(SCACCHIERE.map(s=>[s[0],s]));
/* nomi della prima versione che non ci sono più */
const VECCHIE={venato:"acero",noce:"palissandro",cioccolato:"palissandro",sabbia:"travertino",oliva:"torneo",acqua:"panno",mare:"panno",pietra:"granito"};
export const PREDEFINITA="acero";
export const scacchiera=()=>{const v=store.get("profilo.scacchiera",PREDEFINITA);return SC[v]?v:SC[VECCHIE[v]]?VECCHIE[v]:PREDEFINITA};
export const tramaUrl=(id,q)=>new URL(`scacchiere/${id}-${q}.jpg`,document.baseURI).href;

/* Coordinate (dentro le case, fuori, nascoste) e mosse possibili quando si tocca un pezzo:
   valgono per tutte le scacchiere e si salvano con i progressi (Saverio 02/12). */
export const COORDINATE=[["dentro","Dentro"],["fuori","Fuori"],["nascoste","Nascoste"]];
export const coordinate=()=>{const v=store.get("profilo.coordinate","dentro");return COORDINATE.some(c=>c[0]===v)?v:"dentro"};
export const mosseLegali=()=>store.get("profilo.mosseLegali",true)!==false;
export function impostaCoordinate(v){if(!COORDINATE.some(c=>c[0]===v))return;store.set("profilo.coordinate",v);applicaAspetto()}
export function impostaMosseLegali(on){store.set("profilo.mosseLegali",!!on);applicaAspetto()}
/* Contorno dei pezzi di un set su una scacchiera: {wl,wd,bl,bd} = "scuro" | "chiaro" | null (w/b = colore del pezzo,
   l/d = casa chiara/scura). Lo usano la scacchiera vera (applicaAspetto) e le miniature dei pezzi in Impostazioni.
   Contorno a contrasto per TUTTI i pezzi, uguale su tutte le case (Saverio 02/12): scuro intorno ai pezzi chiari,
   chiaro intorno a quelli scuri, deciso dalla luminosità media del pezzo (core/pezzi-luce.json). Così lo stesso
   pezzo ha lo stesso bordo ovunque e i pezzi tinta su tinta restano staccati dalla casa. */
export function aloni(setId=setPezzi(),scId=scacchiera()){
  const s=SC[scId]||SC[PREDEFINITA],set=LUCE[setId]||{},Ll=lum(s[2]),Ld=lum(s[3]),r={};
  const media=g=>g?g.reduce((a,v,i)=>a+v*((i+.5)/16)**2,0):null;
  for(const c of ["w","b"]){
    const g=set[c],m=media(g),a=m==null?null:(m>=.2?"scuro":"chiaro");
    /* se su un tipo di casa quel colore non basta (pezzo e casa a mezza tinta), lì si usa l'altro: lo spessore resta uguale */
    for(const [q,L] of [["l",Ll],["d",Ld]])r[c+q]=a&&!siVede(g,L,a==="scuro"?0:1)?(contorno(g,L)||a):a;
  }
  return r;
}
export function applicaAspetto(){
  const s=SC[scacchiera()],h=document.documentElement,r=h.style;
  {const c=coordinate();if(c==="dentro")delete h.dataset.coord;else h.dataset.coord=c}
  if(mosseLegali())delete h.dataset.senzaMosse;else h.dataset.senzaMosse="";
  r.setProperty("--sq-light",s[2]);r.setProperty("--sq-dark",s[3]);
  if(s[5]){
    r.setProperty("--sq-img-l",`url("${tramaUrl(s[0],"l")}")`);r.setProperty("--sq-img-d",`url("${tramaUrl(s[0],"d")}")`);h.dataset.trama=s[0];
  }else{r.removeProperty("--sq-img-l");r.removeProperty("--sq-img-d");delete h.dataset.trama}
  /* trame anche per i diagrammi in SVG (biblioteca/mini.js): due motivi condivisi da tutta la pagina */
  let d=document.getElementById("sq-trame");
  if(!d&&document.body){d=document.createElementNS("http://www.w3.org/2000/svg","svg");d.id="sq-trame";d.setAttribute("width","0");d.setAttribute("height","0");d.setAttribute("aria-hidden","true");d.style.position="absolute";document.body.appendChild(d)}
  if(d)d.innerHTML=s[5]?["l","d"].map(q=>`<defs><pattern id="sqi-${q}" patternUnits="userSpaceOnUse" width="8" height="8"><image href="${tramaUrl(s[0],q)}" width="8" height="8" preserveAspectRatio="none"/></pattern></defs>`).join(""):"";
  /* scacchiere Calcio: linee del campo + stemma della squadra in trasparenza nel cerchio di centrocampo (Saverio 02/12) */
  if(s[4]==="Calcio")h.dataset.campo="";else delete h.dataset.campo;
  if(s[4]==="Calcio"){r.setProperty("--stemma",`url("${new URL(`scacchiere/stemma-${s[0]}.png`,document.baseURI).href}")`);h.dataset.stemma=s[0]}else{r.removeProperty("--stemma");delete h.dataset.stemma}
  /* suoni di mosse, catture e fine partita col materiale della scacchiera (core/timbri.js) */
  {const tb=TIMBRO_ID[s[0]]||TIMBRO_GRUPPO[s[4]];if(tb)h.dataset.suono=tb;else delete h.dataset.suono}
  rileggiPezzi();
  /* contorno ai pezzi che su questa scacchiera si vedrebbero poco (regole in core/contrasti.js) */
  const al=aloni();
  for(const k of ["wl","wd","bl","bd"]){const n="alone"+k[0].toUpperCase()+k[1];if(al[k])h.dataset[n]=al[k];else delete h.dataset[n]}
  if(d)d.insertAdjacentHTML("beforeend",`<defs>${["scuro","chiaro"].map(a=>`<filter id="alone-${a}" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius=".03" result="g"/><feFlood flood-color="${a==="scuro"?"#000":"#fff"}" flood-opacity=".9"/><feComposite in2="g" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`).join("")}</defs>`);
}
/* Stemmi delle squadre (public/scacchiere/stemma-<id>.png, sfondo tolto; marchi delle squadre, messi su scelta
   di Saverio): in trasparenza nel cerchio di centrocampo della scacchiera e nelle miniature delle scacchiere Calcio in Profilo › Impostazioni › Scacchiera e pezzi. */
export const CALCIO=new Set(SCACCHIERE.filter(s=>s[4]==="Calcio").map(s=>s[0]));
export function impostaScacchiera(id){if(!SC[id])return;store.set("profilo.scacchiera",id);applicaAspetto()}
export function impostaPezzi(id){if(!SET_PEZZI.some(s=>s[0]===id))return;store.set("profilo.pezzi",id);applicaAspetto()}

/* ---- immagine del profilo ---- */
/* sfondi del cerchio: [id, nome, colore] */
export const SFONDI=[
  ["sabbia","Sabbia","#e9e1d0"],["legno","Legno","#b58863"],["blu","Blu","#1c5c9c"],["verde","Verde","#4f7a3a"],
  ["rosso","Rosso","#a33b2f"],["viola","Viola","#6c4f96"],["oro","Oro","#d9a93f"],["acqua","Acqua","#5c9d92"],
  ["grigio","Grigio","#6b7782"],["notte","Notte","#24303f"],
];
/* figurine: «set:pezzo» */
export const AVATAR=[
  "legno:wN","marmo:wK","metallo:wQ","avorio:bN","vetro:wK","legno:bK",
  "cburnett:wN","cburnett:wQ","cburnett:wK","cburnett:wR","cburnett:wB","cburnett:wP",
  "cburnett:bN","merida:wQ","merida:bN","mpchess:wK","mpchess:bR","chessnut:wB","chessnut:bQ",
  "celtic:wN","celtic:bK","fantasy:wK","fantasy:bN","spatial:wN","spatial:bQ","pirouetti:wQ","pirouetti:bN",
  "rhosgfx:wK","rhosgfx:bN","firi:wN","firi:bK","pixel:wQ","pixel:bN","pixel:wR",
];
const VECCHI={n:"wN",q:"wQ",k:"wK",r:"wR",b:"wB",p:"wP"};
export function avatar(){
  const v=store.get("profilo.avatar","cburnett:wN");
  if(v==="foto")return foto()?"foto":"cburnett:wN";
  if(VECCHI[v])return "cburnett:"+VECCHI[v];
  return AVATAR.includes(v)?v:"cburnett:wN";
}
export const sfondo=()=>{const v=store.get("profilo.avatarSfondo","sabbia");return SFONDI.find(s=>s[0]===v)||SFONDI[0]};
export const figuraUrl=a=>{const[set,p]=a.split(":");return pezzoUrl(p[0],p[1].toLowerCase(),set)};
export const foto=()=>{try{return localStorage.getItem("dispositivo.foto")||""}catch(e){return ""}};

/* <span class="av"> pronto da mettere dove serve; misura con la variabile --av (px) */
export function avatarHtml(cls=""){
  const a=avatar();
  if(a==="foto")return `<span class="av av-foto ${cls}"><img src="${foto()}" alt=""></span>`;
  return `<span class="av ${cls}" style="--avb:${sfondo()[2]}"><img src="${figuraUrl(a)}" alt=""></span>`;
}

/* Foto dal dispositivo: si ritaglia al centro, si rimpicciolisce a 192px e si tiene solo qui. */
export function salvaFoto(file){
  return new Promise((ok,no)=>{
    if(!file||!/^image\//.test(file.type))return no(new Error("Scegli un'immagine (foto, JPG o PNG)."));
    const url=URL.createObjectURL(file),img=new Image();
    img.onload=()=>{
      const n=192,c=document.createElement("canvas");c.width=c.height=n;
      const lato=Math.min(img.naturalWidth,img.naturalHeight),x=(img.naturalWidth-lato)/2,y=(img.naturalHeight-lato)/2;
      c.getContext("2d").drawImage(img,x,y,lato,lato,0,0,n,n);
      URL.revokeObjectURL(url);
      const dati=c.toDataURL("image/jpeg",.85);
      try{localStorage.setItem("dispositivo.foto",dati)}catch(e){return no(new Error("Non c'è spazio per salvare la foto su questo dispositivo."))}
      store.set("profilo.avatar","foto");ok(dati);
    };
    img.onerror=()=>{URL.revokeObjectURL(url);no(new Error("Non riesco a leggere questa immagine."))};
    img.src=url;
  });
}
export function togliFoto(){try{localStorage.removeItem("dispositivo.foto")}catch(e){}if(store.get("profilo.avatar")==="foto")store.set("profilo.avatar","cburnett:wN")}
