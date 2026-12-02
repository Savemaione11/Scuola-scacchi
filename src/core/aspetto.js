/* Aspetto scelto in Profilo › Aspetto: colori della scacchiera, set di pezzi, immagine del profilo.
   Scacchiera e pezzi valgono per tutte le scacchiere dell'app (anche miniature e diagrammi) e si salvano
   con i progressi (chiavi «profilo.*»). La foto del profilo resta SOLO su questo dispositivo
   (chiave «dispositivo.foto»: non entra nei salvataggi né nel salvataggio automatico). */
import {store} from "./store.js";
import {pezzoUrl,rileggiPezzi,setPezzi,SET_PEZZI} from "./pezzi.js";
import {lum,contorno} from "./contrasti.js";
import LUCE from "./pezzi-luce.json";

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
  ["cristallo","Cristallo","#d9e2e7","#2b3842","Vetro e metallo",1],
  ["metallo","Argento e bronzo","#b9bfc4","#7a572f","Vetro e metallo",1],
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

export function applicaAspetto(){
  const s=SC[scacchiera()],h=document.documentElement,r=h.style;
  r.setProperty("--sq-light",s[2]);r.setProperty("--sq-dark",s[3]);
  if(s[5]){
    r.setProperty("--sq-img-l",`url("${tramaUrl(s[0],"l")}")`);r.setProperty("--sq-img-d",`url("${tramaUrl(s[0],"d")}")`);h.dataset.trama=s[0];
  }else{r.removeProperty("--sq-img-l");r.removeProperty("--sq-img-d");delete h.dataset.trama}
  /* trame anche per i diagrammi in SVG (biblioteca/mini.js): due motivi condivisi da tutta la pagina */
  let d=document.getElementById("sq-trame");
  if(!d&&document.body){d=document.createElementNS("http://www.w3.org/2000/svg","svg");d.id="sq-trame";d.setAttribute("width","0");d.setAttribute("height","0");d.setAttribute("aria-hidden","true");d.style.position="absolute";document.body.appendChild(d)}
  if(d)d.innerHTML=s[5]?["l","d"].map(q=>`<defs><pattern id="sqi-${q}" patternUnits="userSpaceOnUse" width="8" height="8"><image href="${tramaUrl(s[0],q)}" width="8" height="8" preserveAspectRatio="none"/></pattern></defs>`).join(""):"";
  /* stemma molto sfumato al centro (solo scacchiere Calcio, o qualunque scacchiera se l'utente ha caricato un logo) */
  const st=stemma(s[0]);
  if(st){r.setProperty("--stemma",`url("${st}")`);h.dataset.stemma=stemmaMio(s[0])?"mio":s[0]}else{r.removeProperty("--stemma");delete h.dataset.stemma}
  if(s[4]==="Calcio")h.dataset.campo="";else delete h.dataset.campo;
  rileggiPezzi();
  /* contorno ai pezzi che su questa scacchiera si vedrebbero poco (regole in core/contrasti.js) */
  const set=LUCE[setPezzi()]||{},Ll=lum(s[2]),Ld=lum(s[3]);
  for(const c of ["w","b"])for(const [q,L] of [["l",Ll],["d",Ld]]){const a=contorno(set[c],L),k="alone"+c.toUpperCase()+q;if(a)h.dataset[k]=a;else delete h.dataset[k]}
  if(d)d.insertAdjacentHTML("beforeend",`<defs>${["scuro","chiaro"].map(a=>`<filter id="alone-${a}" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius=".03" result="g"/><feFlood flood-color="${a==="scuro"?"#000":"#fff"}" flood-opacity=".9"/><feComposite in2="g" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`).join("")}</defs>`);
}
/* Stemmi: le scacchiere Calcio mostrano lo stemma della squadra (public/scacchiere/stemma-<id>.png, sfondo tolto;
   sono marchi delle squadre, messi su scelta di Saverio). Su qualunque scacchiera si può caricare un logo proprio,
   che resta SOLO su questo dispositivo (chiave «dispositivo.stemma.<scacchiera>»), con lo sfondo tolto. */
export const CALCIO=new Set(SCACCHIERE.filter(s=>s[4]==="Calcio").map(s=>s[0]));
export const stemmaMio=id=>{try{return localStorage.getItem("dispositivo.stemma."+id)||""}catch(e){return ""}};
export function stemma(id){const m=stemmaMio(id);if(m)return m;return CALCIO.has(id)?new URL(`scacchiere/stemma-${id}.png`,document.baseURI).href:""}
export function togliStemma(id){try{localStorage.removeItem("dispositivo.stemma."+id)}catch(e){}applicaAspetto()}
export function salvaStemma(file,id){
  return new Promise((ok,no)=>{
    if(!file||!/^image\//.test(file.type))return no(new Error("Scegli un'immagine (PNG, JPG, WEBP o SVG)."));
    const url=URL.createObjectURL(file),img=new Image();
    img.onload=()=>{
      URL.revokeObjectURL(url);
      const w0=img.naturalWidth||300,h0=img.naturalHeight||300,k=Math.min(1,320/Math.max(w0,h0)),w=Math.max(1,Math.round(w0*k)),h=Math.max(1,Math.round(h0*k));
      const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.drawImage(img,0,0,w,h);
      const im=x.getImageData(0,0,w,h);togliSfondo(im.data,w,h);x.putImageData(im,0,0);
      const dati=taglia(c).toDataURL("image/png");
      try{localStorage.setItem("dispositivo.stemma."+id,dati)}catch(e){return no(new Error("Non c'è spazio per salvare il logo su questo dispositivo."))}
      applicaAspetto();ok(dati);
    };
    img.onerror=()=>{URL.revokeObjectURL(url);no(new Error("Non riesco a leggere questa immagine."))};
    img.src=url;
  });
}
/* sfondo trasparente: se il bordo dell'immagine è di un colore pieno, lo toglie partendo dai bordi (riempimento),
   così il disegno dentro resta intero anche se usa lo stesso colore */
function togliSfondo(d,w,h){
  const px=i=>[d[i*4],d[i*4+1],d[i*4+2],d[i*4+3]];
  const ang=[0,w-1,(h-1)*w,(h-1)*w+w-1].map(px);
  if(ang.some(a=>a[3]<200))return; /* ha già la trasparenza */
  const rif=ang[0];if(ang.some(a=>Math.abs(a[0]-rif[0])+Math.abs(a[1]-rif[1])+Math.abs(a[2]-rif[2])>60))return;
  const simile=i=>d[i*4+3]>0&&Math.abs(d[i*4]-rif[0])+Math.abs(d[i*4+1]-rif[1])+Math.abs(d[i*4+2]-rif[2])<70;
  const vista=new Uint8Array(w*h),coda=[];
  for(let x=0;x<w;x++){coda.push(x,(h-1)*w+x)}for(let y=0;y<h;y++){coda.push(y*w,y*w+w-1)}
  while(coda.length){const i=coda.pop();if(vista[i]||!simile(i))continue;vista[i]=1;d[i*4+3]=0;
    const x=i%w,y=(i/w)|0;if(x>0)coda.push(i-1);if(x<w-1)coda.push(i+1);if(y>0)coda.push(i-w);if(y<h-1)coda.push(i+w)}
}
/* ritaglia i margini vuoti, così il logo sta al centro della scacchiera */
function taglia(c){
  const x=c.getContext("2d"),{width:w,height:h}=c,d=x.getImageData(0,0,w,h).data;let a=w,b=h,e=-1,f=-1;
  for(let y=0;y<h;y++)for(let i=0;i<w;i++)if(d[(y*w+i)*4+3]>8){if(i<a)a=i;if(i>e)e=i;if(y<b)b=y;if(y>f)f=y}
  if(e<0)return c;const o=document.createElement("canvas");o.width=e-a+1;o.height=f-b+1;o.getContext("2d").drawImage(c,a,b,o.width,o.height,0,0,o.width,o.height);return o;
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
