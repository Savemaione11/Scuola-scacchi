/* Aspetto scelto in Profilo › Aspetto: colori della scacchiera, set di pezzi, immagine del profilo.
   Scacchiera e pezzi valgono per tutte le scacchiere dell'app (anche miniature e diagrammi) e si salvano
   con i progressi (chiavi «profilo.*»). La foto del profilo resta SOLO su questo dispositivo
   (chiave «dispositivo.foto»: non entra nei salvataggi né nel salvataggio automatico). */
import {store} from "./store.js";
import {pezzoUrl,rileggiPezzi,SET_PEZZI} from "./pezzi.js";

/* venature leggere per le scacchiere di legno */
const VENE="repeating-linear-gradient(96deg,rgba(60,30,0,.07) 0 1px,transparent 1px 5px,rgba(255,240,220,.06) 5px 6px,transparent 6px 11px)";
/* [id, nome, casa chiara, casa scura, venature?] */
export const SCACCHIERE=[
  ["legno","Legno","#f0d9b5","#b58863"],
  ["venato","Venato","#ecd2a6","#a8774c",1],
  ["noce","Noce","#dcbd95","#86583a",1],
  ["ciliegio","Ciliegio","#f0d7c2","#a65e47"],
  ["cioccolato","Cioccolato","#dfc4a3","#6f4a30"],
  ["sabbia","Sabbia","#f2e8d2","#c6a777"],
  ["torneo","Torneo","#eeeed2","#769656"],
  ["oliva","Oliva","#e8e5c6","#9a955a"],
  ["acqua","Acqua","#ddefe9","#5c9d92"],
  ["blu","Blu","#dee3e6","#8ca2ad"],
  ["mare","Mare","#dbe7f2","#4f7ea7"],
  ["notte","Notte","#a7b2c0","#4b5668"],
  ["ardesia","Ardesia","#cfd3d7","#6b7782"],
  ["pietra","Pietra","#e6e3de","#a29b91"],
  ["viola","Viola","#eae2f3","#8e75af"],
  ["corallo","Corallo","#f6ded6","#cb8975"],
  ["libro","Libro","#ffffff","#c3beb4"],
  ["contrasto","Alto contrasto","#f7f7f7","#4f4f4f"],
];
const SC=Object.fromEntries(SCACCHIERE.map(s=>[s[0],s]));
export const scacchiera=()=>SC[store.get("profilo.scacchiera","legno")]?store.get("profilo.scacchiera","legno"):"legno";

export function applicaAspetto(){
  const s=SC[scacchiera()],r=document.documentElement.style;
  if(s[0]==="legno"){r.removeProperty("--sq-light");r.removeProperty("--sq-dark")}
  else{r.setProperty("--sq-light",s[2]);r.setProperty("--sq-dark",s[3])}
  if(s[4])r.setProperty("--sq-tex",VENE);else r.removeProperty("--sq-tex");
  rileggiPezzi();
}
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
