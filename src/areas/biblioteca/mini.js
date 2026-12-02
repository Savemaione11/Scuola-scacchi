/* Scacchiere in miniatura (solo disegno, in SVG) e anteprime animate per schede e finestre a comparsa. */
import {Chess} from "chess.js";
import {pezzoUrl} from "../../core/pezzi.js";
import {abbina,scarto,calmo,DURATA,CURVA,CURVA_VIA} from "../../core/scivolo.js";
const F="abcdefgh";

/* SVG di una posizione. ultima = [da,a] per evidenziare l'ultima mossa. */
/* Anello attorno a una casa citata nel testo (evid = «e4»). */
function anello(sq,orient){if(!sq)return "";const c=F.indexOf(sq[0]),r=+sq[1];if(c<0||!r)return "";
  const x=orient==="w"?c:7-c,y=orient==="w"?8-r:r-1;
  return `<rect class="mini-ref" x="${x+.06}" y="${y+.06}" width=".88" height=".88" fill="none" stroke="var(--sc,#e9b04a)" stroke-width=".13"/>`}
export function svgPosizione(fen,ultima,orient="w",evid=null){
  const righe=fen.split(" ")[0].split("/");let h="";
  for(let r=0;r<8;r++){let c=0;for(const ch of righe[r]){if(/\d/.test(ch)){c+=+ch;continue}
    const x=orient==="w"?c:7-c,y=orient==="w"?r:7-r;
    const col=ch===ch.toUpperCase()?"w":"b",al=typeof document!=="undefined"&&document.documentElement.dataset["alone"+col.toUpperCase()+((x+y)%2?"d":"l")];
    h+=`<image data-p="${col}${ch.toLowerCase()}" href="${pezzoUrl(col,ch.toLowerCase())}" x="${x}" y="${y}" width="1" height="1"${al?` filter="url(#alone-${al})"`:""}/>`;c++}}
  /* stesse case lisce dell'altra scacchiera */
  let L="",D="",E="";
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){const sq=F[orient==="w"?c:7-c]+(orient==="w"?8-r:r+1);
    const b=`M${c} ${r}h1v1h-1z`,scura=(r+c)%2===1;
    if(scura)D+=b;else L+=b;
    if(ultima&&(ultima[0]===sq||ultima[1]===sq))E+=b}
  const tr=typeof document!=="undefined"&&document.documentElement.dataset.trama;
  const q=`<path d="${L}" fill="var(--sq-light)"/><path d="${D}" fill="var(--sq-dark)"/>`+(tr?`<path d="${L}" fill="url(#sqi-l)"/><path d="${D}" fill="url(#sqi-d)"/>`:"")+(E?`<path d="${E}" fill="var(--sq-last)"/>`:"");
  /* lettere e numeri nell'angolo delle case, come sulla scacchiera interattiva (si vedono nei diagrammi, non nelle miniature) */
  let cd="",co="";for(let i=0;i<8;i++){
    const fl=F[orient==="w"?i:7-i],rk=orient==="w"?8-i:i+1;
    cd+=`<text x="${i+.93}" y="7.94" text-anchor="end" class="cd" fill="var(${(i+7)%2===1?"--sq-light":"--sq-dark"})">${fl}</text>`;
    cd+=`<text x=".06" y="${i+.21}" class="cd" fill="var(${(i)%2===1?"--sq-light":"--sq-dark"})">${rk}</text>`;
    co+=`<text x="${i+.5}" y="8.31" text-anchor="middle">${fl}</text><text x="-.19" y="${i+.6}" text-anchor="middle">${rk}</text>`}
  return `<svg class="mini" viewBox="0 0 8 8" role="img" aria-label="Posizione sulla scacchiera" shape-rendering="crispEdges">${q}<g shape-rendering="auto">${h}</g><g class="cds" shape-rendering="auto">${cd}</g><g class="cdo" shape-rendering="auto" aria-hidden="true"><rect width="8" height="8" fill="none" stroke="rgba(0,0,0,.6)" stroke-width=".025"/>${co}</g>${anello(evid,orient)}</svg>`;
}
/* Posizioni di un'anteprima {f,m,k}: fen dopo ogni mossa e mosse giocate. */
export function sequenza(p){
  const g=new Chess(p.f),out=[{fen:p.f,ultima:null}];
  for(const m of p.m||[]){const r=g.move({from:m.slice(0,2),to:m.slice(2,4),promotion:m[4]||"q"});if(!r)break;out.push({fen:g.fen(),ultima:[r.from,r.to]})}
  return out;
}
const lato=fen=>fen.split(" ")[1]==="b"?"b":"w";
/* Miniatura statica: la posizione k dell'anteprima, vista dal lato che muove all'inizio. */
export function miniatura(p){const s=sequenza(p),i=Math.min(p.k||0,s.length-1);return svgPosizione(s[i].fen,s[i].ultima,p.o||lato(p.f))}

/* Anima un'anteprima dentro el. Restituisce la funzione che la ferma. */
export function anima(el,p,passo=850){
  const s=sequenza(p),o=p.o||lato(p.f);let i=0,t=null;
  const disegna=()=>{posa(el,svgPosizione(s[i].fen,s[i].ultima,o),o)};
  disegna();
  if(s.length>1){const vai=()=>{i=i+1<s.length?i+1:0;disegna();t=setTimeout(vai,i===s.length-1?passo*2.2:i===0?passo*1.4:passo)};t=setTimeout(vai,passo*1.2)}
  return ()=>clearTimeout(t);
}

/* Disegna le miniature quando la scheda entra nello schermo (le pagine hanno centinaia di schede). */
export function pigro(radice,disegna){
  const els=[...radice.querySelectorAll("[data-mini]")];
  if(!("IntersectionObserver" in window)){els.forEach(disegna);return ()=>{}}
  /* quelle già nello schermo si disegnano subito, insieme alla pagina (niente miniature che compaiono dopo) */
  const h=innerHeight+300;
  const resto=els.filter(e=>{const r=e.getBoundingClientRect();if(r.width&&r.bottom>-300&&r.top<h){disegna(e);return false}return true});
  const io=new IntersectionObserver(v=>v.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);disegna(e.target)}}),{rootMargin:"300px"});
  resto.forEach(e=>io.observe(e));return ()=>io.disconnect();
}

/* Mette un diagramma SVG in el facendo scivolare i pezzi dalla posizione già disegnata (regole in core/scivolo.js).
   orient serve solo a non animare quando la scacchiera viene girata. */
const casaVista=im=>String.fromCharCode(97+Math.round(+im.getAttribute("x")))+(8-Math.round(+im.getAttribute("y")));
function pezziSvg(el){const pos={},nodi={};el.querySelectorAll("svg.mini image[data-p]").forEach(im=>{const k=casaVista(im);pos[k]=im.dataset.p;nodi[k]=im});return {pos,nodi}}
export function posa(el,html,orient="w"){
  const vecchio=el.dataset.or===orient&&!calmo()?pezziSvg(el):null;
  el.innerHTML=html;el.dataset.or=orient;
  if(!vecchio)return;
  const nuovo=pezziSvg(el),ab=abbina(vecchio.pos,nuovo.pos);if(!ab)return;
  const g=el.querySelector("svg.mini image[data-p]")?.parentNode;
  let lunga=0;ab.mosse.forEach(([da,a])=>{const[dx,dy]=scarto(da,a,"w");lunga=Math.max(lunga,Math.hypot(dx,dy))});
  const dur=DURATA(lunga);
  ab.via.forEach(k=>{const v=vecchio.nodi[k];if(!g||!v||!v.animate)return;g.insertBefore(v,g.firstChild);
    v.animate([{opacity:1},{opacity:0}],{duration:dur,easing:CURVA_VIA,fill:"forwards"}).onfinish=()=>v.remove()});
  ab.nuovi.forEach(k=>{const im=nuovo.nodi[k];if(im&&im.animate)im.animate([{opacity:0},{opacity:1}],{duration:dur,easing:CURVA_VIA})});
  ab.mosse.forEach(([da,a])=>{const im=nuovo.nodi[a];if(!im||!im.animate)return;const[dx,dy]=scarto(da,a,"w");
    im.parentNode.appendChild(im);   /* sopra gli altri pezzi mentre passa */
    im.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:"none"}],{duration:dur,easing:CURVA})});
}
