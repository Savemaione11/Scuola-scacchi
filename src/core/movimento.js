/* Movimento sobrio: numeri che scorrono fino al valore. Il resto (entrate a cascata, barre, grafici)
   è in CSS. Con «riduci movimento» attivo i numeri compaiono subito al valore finale. */
const calmo=()=>typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;
const esce=t=>1-Math.pow(1-t,3);

function scorri(el){
  const fin=parseInt(el.textContent,10);
  if(!Number.isFinite(fin)||fin<2)return;
  const dur=Math.min(900,450+fin*6),t0=performance.now();
  const passo=t=>{
    const x=Math.min(1,(t-t0)/dur);
    el.textContent=Math.round(fin*esce(x));
    if(x<1&&el.isConnected)requestAnimationFrame(passo);else el.textContent=fin;
  };
  el.textContent=0;
  requestAnimationFrame(passo);
}

/* cerca i numeri marcati con data-conta e li fa scorrere una volta sola */
export function conta(radice){
  if(calmo())return;
  radice.querySelectorAll("[data-conta]:not([data-fatto])").forEach(el=>{el.dataset.fatto="1";scorri(el)});
}

/* osserva la pagina: ogni volta che un'area disegna qualcosa di nuovo, i numeri marcati scorrono */
export function avviaMovimento(radice){
  let atteso=false;
  const vai=()=>{if(atteso)return;atteso=true;requestAnimationFrame(()=>{atteso=false;conta(radice)})};
  new MutationObserver(vai).observe(radice,{childList:true,subtree:true});
  vai();
}
