/* Regole comuni ai controlli sulle posizioni. chess.js 0.10.3 accetta FEN che in partita non possono nascere
   (Re senza il tratto sotto scacco, pedoni in prima traversa, arrocco o en passant incoerenti, troppi pezzi):
   le controlliamo qui. Le scacchiere senza Re (esempi di movimento dei pezzi) non contano. */
import ChessMod from "chess.js";
const Chess=ChessMod.Chess||ChessMod;

/* il Re del lato che NON ha il tratto non può essere sotto scacco: l'ultima mossa avrebbe lasciato il proprio Re in presa */
export function reSenzaTrattoSottoScacco(fen){
  const p=String(fen).trim().split(/\s+/);if(p.length<2)return false;
  const re=p[1]==="w"?"k":"K";if(!p[0].includes(re))return false;
  p[1]=p[1]==="w"?"b":"w";p[3]="-";
  const g=new Chess();if(!g.load(p.join(" ")))return false;
  return g.in_check();
}

/* scacchiera come mappa casa → pezzo (lettera FEN) */
function scacchiera(campo){
  const b={};campo.split("/").forEach((riga,i)=>{let c=0;for(const x of riga){if(/\d/.test(x))c+=+x;else{b["abcdefgh"[c]+(8-i)]=x;c++}}});return b;
}
const chiara=q=>("abcdefgh".indexOf(q[0])+ +q[1])%2===1;

/* Tutti i motivi per cui una FEN non può nascere in partita (elenco vuoto = va bene). */
export function problemiFen(fen){
  const out=[];const p=String(fen).trim().split(/\s+/);
  const v=new Chess().validate_fen(fen);if(!v.valid)return [v.error];
  const b=scacchiera(p[0]),pezzi=Object.entries(b);
  const conta=x=>pezzi.filter(([,y])=>y===x).length;
  const K=conta("K"),k=conta("k");
  if(K===0&&k===0)return out; /* scacchiera dimostrativa senza Re */
  if(K!==1||k!==1)out.push(`Re: ${K} bianchi e ${k} neri`);
  if(pezzi.some(([q,x])=>/[pP]/.test(x)&&/[18]/.test(q[1])))out.push("pedone in prima o ottava traversa");
  for(const [lato,P,pz] of [["bianco","P","QRBN"],["nero","p","qrbn"]]){
    const ped=conta(P),[Q,R,B,N]=[...pz].map(conta);
    const alf=pezzi.filter(([,x])=>x===pz[2]),ch=alf.filter(([q])=>chiara(q)).length,sc=alf.length-ch;
    const promossi=Math.max(0,Q-1)+Math.max(0,R-2)+Math.max(0,N-2)+Math.max(0,ch-1)+Math.max(0,sc-1);
    if(ped>8)out.push(`${ped} pedoni ${lato==="bianco"?"bianchi":"neri"}`);
    else if(ped+promossi>8)out.push(`troppi pezzi promossi per il ${lato}`);
  }
  /* arrocco: Re e Torre devono essere sulle case di partenza */
  const arr=p[2]||"-";
  for(const [c,re,torre] of [["K","e1","h1"],["Q","e1","a1"],["k","e8","h8"],["q","e8","a8"]]){
    if(!arr.includes(c))continue;const bianco=c===c.toUpperCase();
    if(b[re]!==(bianco?"K":"k")||b[torre]!==(bianco?"R":"r"))out.push(`diritto d'arrocco ${c} senza Re o Torre a posto`);
  }
  /* en passant: il pedone appena spinto di due case davanti, la casa e quella di partenza vuote */
  const ep=p[3]||"-";
  if(ep!=="-"){
    const traversa=p[1]==="w"?"6":"3",col=ep[0];
    const ped=p[1]==="w"?col+"5":col+"4",part=p[1]==="w"?col+"7":col+"2";
    if(ep[1]!==traversa||b[ped]!==(p[1]==="w"?"p":"P")||b[ep]||b[part])out.push(`casa en passant ${ep} incoerente`);
  }
  if(reSenzaTrattoSottoScacco(fen))out.push("il Re del lato che non ha il tratto è già sotto scacco");
  return out;
}
