/* Passaggi della Biblioteca per una domanda: ogni voce è divisa nelle sue sezioni (i titoli «## »), ogni sezione
   riceve un punteggio dalle parole della domanda (ridotte alla radice e con i sinonimi, come in core/dubbi.js),
   e si restituiscono le sezioni migliori con il paragrafo più vicino e il link diretto #biblioteca/a/<voce>/<sezione>.
   Tutto in locale: usa gli stessi dati della Biblioteca, già salvati per l'uso senza rete. */
import {parole,norm,contiene} from "./parole.js";

let pezzi=null;
function caricaPezzi(){
  if(!pezzi)pezzi=Promise.all([import("../areas/biblioteca/api.js"),import("../areas/biblioteca/testo.js"),import("../areas/biblioteca/argomento.js")])
    .then(async([api,testo,arg])=>{
      const D=await api.carica();const out=[];
      for(const a of D.A){
        const B=testo.blocchi(a.spiegazione);
        let cur={voce:a,titolo:"",id:"",par:[]};const sez=[cur];
        B.forEach((b,i)=>{
          if(b.t==="h"){cur={voce:a,titolo:b.x,id:arg.titoloId(b.x,i),par:[]};sez.push(cur);return}
          if(b.t==="dia")return;
          const x=b.t==="ul"?b.x.join(" · "):b.t==="warn"&&b.li?b.x+": "+b.li.join(" · "):b.x;
          cur.par.push(String(x).replace(/\[([^\]]+)\]\((?:p:)?[a-z0-9_-]+(?:@\d+)?\)/g,"$1").replace(/[*_`]+/g,""));
        });
        for(const s of sez)if(s.par.length)out.push({...s,nt:norm(a.titolo+" "+(a.temi||[]).join(" ")),ns:norm(s.titolo),np:s.par.map(norm)});
      }
      return out;
    }).catch(e=>{pezzi=null;throw e});
  return pezzi;
}

/* Restituisce fino a n passaggi: {titolo voce, sezione, testo, href}. Le parole rare contano di più. */
export async function trovaPassaggi(domanda,n=3){
  const Q=parole(domanda);if(!Q.length)return [];
  const P=await caricaPezzi();
  const df=new Map();for(const alt of Q)df.set(alt[0],P.filter(s=>s.np.some(t=>contiene(t,alt))).length);
  const peso=alt=>Math.log(1+P.length/((df.get(alt[0])||0)+1));
  const ris=[];
  for(const s of P){
    let tot=0,trovate=0;
    for(const alt of Q){
      const w=peso(alt);let b=0;
      if(contiene(s.nt,alt))b=Math.max(b,3);
      if(contiene(s.ns,alt))b=Math.max(b,2.5);
      if(s.np.some(t=>contiene(t,alt)))b=Math.max(b,1);
      if(b){tot+=w*b;trovate++}
    }
    if(!trovate)continue;
    /* il paragrafo con più parole della domanda */
    let mi=0,mp=-1;s.np.forEach((t,i)=>{const c=Q.reduce((k,alt)=>k+(contiene(t,alt)?peso(alt):0),0);if(c>mp){mp=c;mi=i}});
    ris.push({p:tot*(trovate/Q.length),s,mi});
  }
  ris.sort((a,b)=>b.p-a.p);
  const viste=new Set(),out=[];
  for(const r of ris){
    if(viste.has(r.s.voce.id))continue;          // una sola sezione per voce: più varietà
    viste.add(r.s.voce.id);
    const t=r.s.par[r.mi];
    out.push({voce:r.s.voce.titolo,sezione:r.s.titolo,testo:t.length>320?t.slice(0,t.lastIndexOf(" ",310))+" …":t,
      href:"#biblioteca/a/"+r.s.voce.id+(r.s.id?"/"+r.s.id:"")});
    if(out.length>=n)break;
  }
  return out;
}
