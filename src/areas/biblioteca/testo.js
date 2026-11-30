/* Il testo degli articoli della Biblioteca (campo «spiegazione» di argomenti.json).
   Blocchi separati da una riga vuota:
     testo normale          paragrafo
     ## Titolo              titolo di sezione
     > Etichetta: testo     riquadro «da ricordare» (l'etichetta prima dei due punti è facoltativa)
     !> Etichetta: testo    riquadro di avvertimento (errori tipici)
     - voce                 elenco (una voce per riga)
     @ FEN | mosse | testo  diagramma: mosse in notazione SAN inglese, ognuna seguita se serve da {commento}
   Lo stesso modulo lo usa strumenti/verifica-biblioteca.mjs per controllare le posizioni. */
import {Chess} from "chess.js";

export function blocchi(t){
  /* un elenco attaccato a un paragrafo diventa un blocco a sé */
  /* un riquadro «!> Titolo» seguito da un elenco tiene l'elenco dentro di sé */
  t=String(t||"").replace(/(^|\n)(!> [^\n:]*)\n((?:- [^\n]*(?:\n|$))+)/g,(m,a,h,l)=>a+h+"\u0001"+l.trim().split("\n").map(x=>x.replace(/^-\s*/,"").trim()).join("\u0001")+"\n");
  t=t.replace(/([^\n-][^\n]*)\n(- )/g,"$1\n\n$2").replace(/(\n- [^\n]*)\n([^\n-])/g,"$1\n\n$2");
  return t.split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean).map(p=>{
    if(p.startsWith("## "))return {t:"h",x:p.slice(3).trim()};
    if(p.startsWith("!> ")&&p.includes("\u0001")){const [tit,...li]=p.slice(3).split("\u0001");return {t:"warn",x:tit.trim(),li}}
    if(p.startsWith("!> "))return {t:"warn",x:p.slice(3).replace(/\n!?>\s?/g," ").trim()};
    if(p.startsWith("> "))return {t:"box",x:p.slice(2).replace(/\n>\s?/g," ").trim()};
    if(p.startsWith("@ "))return {t:"dia",x:diagramma(p.slice(2))};
    if(/^- /.test(p))return {t:"ul",x:p.split(/\n/).map(l=>l.replace(/^-\s*/,"").trim()).filter(Boolean)};
    return {t:"p",x:p.replace(/\n/g," ")};
  });
}

/* «FEN | Nf3 {commento} Nc6 | didascalia» → {fen, mosse:[{san,nota}], didascalia, lato} */
export function diagramma(s){
  const [fen,mosse="",...resto]=s.split("|").map(x=>x.trim());
  const out=[];const re=/\{([^}]*)\}|(\S+)/g;let m;
  while((m=re.exec(mosse))){
    if(m[1]!==undefined){if(out.length)out[out.length-1].nota=m[1].trim();else out.inizio=m[1].trim()}
    else if(!/^\d+\.+$/.test(m[2]))out.push({san:m[2].replace(/^\d+\.+/,""),nota:""});
  }
  return {fen,mosse:out,inizio:out.inizio||"",didascalia:resto.join("|"),lato:fen.split(" ")[1]==="b"?"b":"w"};
}

/* Posizioni dopo ogni mossa; errore se una mossa non è legale. */
export function leggiDiagramma(d){
  const g=new Chess(d.fen);
  const pos=[{fen:g.fen(),ultima:null,san:"",num:"",nota:d.inizio}];
  for(const m of d.mosse){
    const fenPrima=g.fen().split(" "),num=fenPrima[5]+(fenPrima[1]==="w"?".":"...");
    const r=g.move(m.san,{sloppy:true});
    if(!r)throw new Error(`mossa illegale ${m.san} in ${d.fen}`);
    pos.push({fen:g.fen(),ultima:[r.from,r.to],san:r.san,num,nota:m.nota});
  }
  return {pos,finale:g};
}
