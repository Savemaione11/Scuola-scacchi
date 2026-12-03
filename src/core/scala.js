/* Scala dell'app su PC (Saverio 03/12/2026: «l'app si adatta alla finestra», poi «troppo grosso, come prima»).
   Fino a una finestra di 1600x900 l'app ha le sue misure normali. Sopra (schermi grandi o zoom del browser ridotto)
   tutta l'app (barra laterale, pagine e finestre sovrapposte) cresce insieme, ma al massimo di 1,25 volte, così le pagine
   restano proporzionate tra loro invece di diventare isole piccole in mezzo allo schermo.
   - zoom CSS su .shell e sulle finestre sovrapposte (html[data-scala] in tema.css), mai su html;
   - dentro gli elementi scalati le unità della finestra sono var(--vh1)/var(--vw1) (1vh/1vw «disegnati»):
     100dvh scritto direttamente sarebbe Z volte più alto della finestra;
   - le misure prese con getBoundingClientRect/innerHeight sono in px dello schermo: dividerle per Z()
     prima di usarle come stile dentro un elemento scalato. */
const PC=901,W0=1600,H0=900,MAX=1.25;
let z=1;
export const Z=()=>z;
function calcola(){
  const w=innerWidth,h=innerHeight,r=document.documentElement;
  let n=w<PC?1:Math.max(1,Math.min(MAX,h/H0,w/W0));
  n=n<1.02?1:Math.floor(n*100)/100;
  z=n;
  if(n>1){
    r.dataset.scala="";r.style.setProperty("--z",String(n));
    r.style.setProperty("--vh1",(h/n/100).toFixed(3)+"px");r.style.setProperty("--vw1",(w/n/100).toFixed(3)+"px");
    /* le regole @media guardano la finestra vera: per le poche soglie sopra 1280px si usa la larghezza «disegnata» */
    r.toggleAttribute("data-stretta",w/n<=1500);
  }else{
    delete r.dataset.scala;delete r.dataset.stretta;
    ["--z","--vh1","--vw1"].forEach(p=>r.style.removeProperty(p));
  }
}
calcola();
addEventListener("resize",calcola);
