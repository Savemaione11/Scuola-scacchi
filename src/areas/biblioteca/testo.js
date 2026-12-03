/* Il testo degli articoli della Biblioteca (campo «spiegazione» di argomenti.json).
   Blocchi separati da una riga vuota:
     testo normale          paragrafo
     ## Titolo              titolo di sezione
     > Etichetta: testo     riquadro «da ricordare» (l'etichetta prima dei due punti è facoltativa)
     !> Etichetta: testo    riquadro di avvertimento (errori tipici)
     - voce                 elenco (una voce per riga)
     @ FEN | mosse | testo  diagramma: mosse in notazione SAN inglese, ognuna seguita se serve da {commento}
                            «?» prima delle mosse = domanda: la soluzione resta nascosta finché non la si chiede;
                            «mosse // altre mosse» = confronto fra varianti (una linguetta per variante).
   Lo stesso modulo lo usa strumenti/verifica-biblioteca.mjs per controllare le posizioni. */
import {Chess} from "chess.js";

export function blocchi(t){
  /* un elenco attaccato a un paragrafo diventa un blocco a sé */
  /* un riquadro «!> Titolo» seguito da un elenco tiene l'elenco dentro di sé */
  t=String(t||"").replace(/(^|\n)(!> [^\n:]*)\n((?:- [^\n]*(?:\n|$))+)/g,(m,a,h,l)=>a+h+"\u0001"+l.trim().split("\n").map(x=>x.replace(/^-\s*/,"").trim()).join("\u0001")+"\n");
  t=t.replace(/([^\n-][^\n]*)\n(- )/g,"$1\n\n$2").replace(/(\n- [^\n]*)\n([^\n-])/g,"$1\n\n$2");
  /* elenco numerato «1. … / 2. …»: anche lui staccato dal paragrafo che lo precede e da quello che segue */
  t=t.replace(/([^\n])\n(1\. )/g,"$1\n\n$2").replace(/(\n\d+\. [^\n]*)\n(?!\d+\. )([^\n])/g,"$1\n\n$2");
  return t.split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean).map(p=>{
    if(p.startsWith("## "))return {t:"h",x:p.slice(3).trim()};
    if(p.startsWith("!> ")&&p.includes("\u0001")){const [tit,...li]=p.slice(3).split("\u0001");return {t:"warn",x:tit.trim(),li}}
    if(p.startsWith("!> "))return {t:"warn",x:p.slice(3).replace(/\n!?>\s?/g," ").trim()};
    if(p.startsWith("> "))return {t:"box",x:p.slice(2).replace(/\n>\s?/g," ").trim()};
    if(p.startsWith("@ "))return {t:"dia",x:diagramma(p.slice(2))};
    if(/^- /.test(p))return {t:"ul",x:p.split(/\n/).map(l=>l.replace(/^-\s*/,"").trim()).filter(Boolean)};
    {const r=p.split(/\n/);if(r.length>1&&r.every(l=>/^\d+\. /.test(l)))return {t:"ul",ord:true,x:r.map(l=>l.replace(/^\d+\.\s*/,"").trim())};}
    return {t:"p",x:p.replace(/\n/g," ")};
  });
}

/* «FEN | Nf3 {commento} Nc6 | didascalia» → {fen, mosse:[{san,nota}], didascalia, lato} */
export function diagramma(s){
  const [fen,campo="",...resto]=s.split("|").map(x=>x.trim());
  let testo=campo,domanda=false;
  if(/^\?(\s|$)/.test(testo)){domanda=true;testo=testo.slice(1).trim()}
  const linea=mosse=>{const out=[];const re=/\{([^}]*)\}|(\S+)/g;let m;
    while((m=re.exec(mosse))){
      if(m[1]!==undefined){if(out.length)out[out.length-1].nota=m[1].trim();else out.inizio=m[1].trim()}
      else if(!/^\d+\.+$/.test(m[2]))out.push({san:m[2].replace(/^\d+\.+/,""),nota:""});
    }
    return out};
  const righe=testo.split(/\s\/\/\s/).map(linea),out=righe[0];
  return {fen,mosse:out,inizio:out.inizio||"",varianti:righe.length>1?righe:null,domanda,didascalia:resto.join("|"),lato:fen.split(" ")[1]==="b"?"b":"w"};
}

/* Posizioni dopo ogni mossa; errore se una mossa non è legale. */
export function leggiDiagramma(d,v=0){
  const g=new Chess(d.fen),mosse=d.varianti?d.varianti[v]:d.mosse;
  const pos=[{fen:g.fen(),ultima:null,san:"",num:"",nota:mosse.inizio||d.inizio}];
  for(const m of mosse){
    const fenPrima=g.fen().split(" "),num=fenPrima[5]+(fenPrima[1]==="w"?".":"...");
    const r=g.move(m.san,{sloppy:true});
    if(!r)throw new Error(`mossa illegale ${m.san} in ${d.fen}`);
    pos.push({fen:g.fen(),ultima:[r.from,r.to],san:r.san,num,nota:m.nota});
  }
  return {pos,finale:g};
}
