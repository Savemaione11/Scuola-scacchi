/* Avviso breve in basso (per esempio «versione nuova pronta»), con un pulsante facoltativo. */
let el=null,timer=0;
export function avviso(testo,azione,fn,durata=7000){
  if(!el){el=document.createElement("div");el.className="avviso";el.setAttribute("role","status");document.body.appendChild(el)}
  el.innerHTML="";
  const t=document.createElement("span");t.textContent=testo;el.appendChild(t);
  if(azione){const b=document.createElement("button");b.type="button";b.className="btn pri";b.textContent=azione;b.onclick=()=>{nascondi();fn&&fn()};el.appendChild(b)}
  const x=document.createElement("button");x.type="button";x.className="avviso-x";x.setAttribute("aria-label","Chiudi");x.textContent="×";x.onclick=nascondi;el.appendChild(x);
  el.classList.add("on");clearTimeout(timer);if(durata)timer=setTimeout(nascondi,azione?durata*2:durata);
}
function nascondi(){if(el)el.classList.remove("on")}
