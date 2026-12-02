/* Scivolamento dei pezzi fra due posizioni, uguale per tutte le scacchiere dell'app
   (scacchiera interattiva in core/board.js e diagrammi SVG in biblioteca/mini.js).
   Confronta la posizione disegnata prima con quella nuova: i pezzi spostati scivolano,
   quelli presi svaniscono, quelli nuovi (promozione senza pedone vicino) compaiono.
   Vale per una mossa, per l'arrocco (Re e Torre insieme), per la presa al varco e per i salti
   di più mosse: tutto dura al massimo ~380 ms, e un nuovo disegno interrompe il precedente.
   Se le posizioni sono troppo diverse (nuovo esercizio, scacchiera girata) il cambio è immediato.
   Con «riduci movimento» non si muove niente. */
export const calmo=()=>typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;
export const DURATA=d=>Math.round(Math.min(380,260+d*20));
export const CURVA="cubic-bezier(.45,.05,.25,1)";   /* parte piano, accelera, si posa morbido */
export const CURVA_VIA="cubic-bezier(.23,1,.32,1)";

/* prima/dopo: {casa:"wq"} (colore+tipo). Restituisce {mosse:[[da,a]],via:[casa],nuovi:[casa]} o null se non conviene animare. */
export function abbina(prima,dopo){
  if(!prima||!dopo)return null;
  const tolti=[],messi=[];let fermi=0;
  for(const s in prima)if(dopo[s]===prima[s])fermi++;else tolti.push(s);
  for(const s in dopo)if(prima[s]!==dopo[s])messi.push(s);
  if(!tolti.length&&!messi.length)return null;
  const d=(a,b)=>Math.hypot(a.charCodeAt(0)-b.charCodeAt(0),+a[1]-+b[1]);
  const mosse=[],usaT=new Set(),usaM=new Set();
  /* coppie stesso pezzo, la più vicina prima */
  const coppie=[];
  for(const a of messi)for(const t of tolti)if(prima[t]===dopo[a])coppie.push([d(t,a),t,a]);
  coppie.sort((x,y)=>x[0]-y[0]);
  for(const[,t,a]of coppie)if(!usaT.has(t)&&!usaM.has(a)){usaT.add(t);usaM.add(a);mosse.push([t,a])}
  /* promozione: un pedone sparito sulla penultima traversa diventa il pezzo nuovo sull'ultima */
  for(const a of messi){if(usaM.has(a)||!(a[1]==="8"||a[1]==="1"))continue;
    const c=dopo[a][0],t=tolti.find(t=>!usaT.has(t)&&prima[t]===c+"p"&&d(t,a)<1.5);
    if(t){usaT.add(t);usaM.add(a);mosse.push([t,a])}}
  const via=tolti.filter(t=>!usaT.has(t)),nuovi=messi.filter(a=>!usaM.has(a));
  /* troppo diverse: meglio il cambio secco */
  if(mosse.length+via.length+nuovi.length>Math.max(4,fermi)||mosse.length>10)return null;
  return {mosse,via,nuovi};
}

/* spostamento in case (dx destra, dy giù) visto dal lato di chi guarda */
export function scarto(da,a,orient){
  const s=orient==="b"?-1:1;
  return [(da.charCodeAt(0)-a.charCodeAt(0))*s,(+a[1]-+da[1])*s];
}
