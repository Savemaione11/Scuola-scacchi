/* Ricerca della Biblioteca: voci, passaggi dentro le voci (sottotitoli e testo) e partite dei maestri, tutto in locale.
   Le parole si riducono alla radice («cambiare», «cambio», «cambi» → «cambi»), le parole vuote si scartano
   («quando», «come», «le»…) e un piccolo dizionario scacchistico avvicina i modi comuni di dire la stessa cosa. */
import {blocchi} from "./testo.js";
import {titoloId} from "./argomento.js";

export const norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g," ").trim();

const VUOTE=new Set(("a ad al alla alle allo agli ai anche che chi ci come con cosa da dal dalla dalle dei del della delle dello degli di dove e ed fa fare gli i il in la le lo ma mi ne nei nel nella nelle non o per perche piu poi quale quali quando quanto se si sia sono su sul sulla sue suo sua tra fra un una uno va vs").split(" "));
const SUFFISSI=["azioni","azione","amento","amenti","mente","zioni","zione","ando","endo","are","ere","ire","ata","ate","ati","ato","uta","ute","uti","uto","ita","ite","iti","ito","i","e","o","a"];
const radice=w=>{if(w.length<=3)return w;for(const s of SUFFISSI)if(w.endsWith(s)&&w.length-s.length>=4)return w.slice(0,-s.length);return w};
/* radice → altre radici che vogliono dire lo stesso (sempre in tutte e due le direzioni) */
const SINONIMI=[["cambi","scambi","semplific","barat"],["torr"],["donn","regin"],["alfier"],["caval"],["pedon"],["matt","scaccomatt"],["patt","stall"],
  ["final","finalin"],["apertur","debutt"],["inchiod","inchiodatur"],["forchett","doppio attacc"],["sacrific","sacrifici"],["attacc","assalt"],["difes","difend","difens"],
  ["isolat","isolan"],["passat","promozion","promuov"],["arrocc"],["opposizion"],["zugzwang","obblig"],["fortezz"],["minoranz"],["carlsbad","struttur cambi"]];
const ALTRE=new Map();for(const g of SINONIMI)for(const r of g)ALTRE.set(r,g);

export function parole(q){
  return norm(q).split(" ").filter(w=>w&&!VUOTE.has(w)).map(w=>{const r=radice(w);return [...new Set([r,...(ALTRE.get(r)||[])])]});
}
/* una parola (con le sue varianti) compare nel testo se una parola del testo inizia con una delle radici */
const contiene=(testo,alt)=>alt.some(r=>(" "+testo).includes(" "+r));

let INDICE=null;
function indice(D){
  if(INDICE)return INDICE;
  INDICE=D.A.map(a=>{
    const B=blocchi(a.spiegazione||"");const sez=[];let cur={id:null,titolo:"",testo:""};
    B.forEach((b,i)=>{if(b.t==="h"){sez.push(cur);cur={id:titoloId(b.x,i),titolo:b.x,testo:""}}
      else{const t=b.t==="ul"?b.x.join(" "):b.t==="dia"?(b.x.didascalia||""):b.x;cur.testo+=" "+(b.li?b.li.join(" "):"")+" "+t}});
    sez.push(cur);
    return {a,t:norm(a.titolo),d:norm(a.descrizione),sez:sez.map(s=>({...s,nt:norm(s.titolo),nx:norm(s.testo),raw:s.testo.replace(/\*\*/g,"").replace(/\[([^\]]+)\]\([^)]+\)/g,"$1")}))}});
  return INDICE;
}

/* una riga di contesto attorno alla prima parola trovata */
function contesto(raw,P){
  const testo=raw.replace(/\s+/g," ").trim(),n=norm(testo);
  let pos=-1;for(const alt of P)for(const r of alt){const k=(" "+n).indexOf(" "+r);if(k>=0&&(pos<0||k<pos))pos=k}
  if(pos<0)return testo.slice(0,140)+(testo.length>140?"…":"");
  /* norm toglie la punteggiatura: la posizione è indicativa, basta per centrare la frase */
  let ini=Math.max(0,pos-60),fine=Math.min(testo.length,pos+110);if(ini){const k=testo.indexOf(" ",ini);if(k>0&&k<pos)ini=k+1}if(fine<testo.length){const k=testo.lastIndexOf(" ",fine);if(k>ini)fine=k}
  return (ini?"…":"")+testo.slice(ini,fine).trim()+(fine<testo.length?"…":"");
}

export function cercaTutto(D,q){
  const P=parole(q);if(!P.length)return {P,voci:[],passi:[],partite:[]};
  const voci=[],passi=[];
  for(const x of indice(D)){
    const tutto=x.t+" "+x.d+" "+x.sez.map(s=>s.nt+" "+s.nx).join(" ");
    if(!P.every(alt=>contiene(tutto,alt)))continue;
    let pt=0;for(const alt of P){if(contiene(x.t,alt))pt+=10;else if(contiene(x.d,alt))pt+=4;else if(x.sez.some(s=>contiene(s.nt,alt)))pt+=6;else pt+=1}
    voci.push({a:x.a,pt});
    for(const s of x.sez){if(!s.id)continue;
      const st=s.nt+" "+s.nx;if(!P.every(alt=>contiene(st,alt)))continue;
      let ps=0;for(const alt of P)ps+=contiene(s.nt,alt)?6:contiene(x.t,alt)?3:1;
      passi.push({a:x.a,id:s.id,titolo:s.titolo,riga:contesto(s.raw,P),pt:ps})}
  }
  voci.sort((u,v)=>v.pt-u.pt);passi.sort((u,v)=>v.pt-u.pt);
  const partite=D.partite.filter(p=>{const t=norm([p.titolo,p.bianco,p.nero,p.luogo,p.anno,(p.temi||[]).join(" "),p.intro].join(" "));return P.every(alt=>contiene(t,alt))})
    .map(p=>({p,pt:P.reduce((s,alt)=>s+(contiene(norm(p.titolo+" "+p.bianco+" "+p.nero),alt)?3:1),0)})).sort((u,v)=>v.pt-u.pt).map(x=>x.p);
  return {P,voci:voci.map(v=>v.a),passi,partite};
}
