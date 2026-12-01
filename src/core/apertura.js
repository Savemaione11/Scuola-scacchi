/* Animazione d'apertura: una volta per sessione, poco più di un secondo. Il pedone-logo avanza di due case
   su una scacchiera di legno 3x3, come la prima mossa di una partita, e compare il nome. Un tocco la salta; con «riduci movimento» non parte. */
import {logoUrl} from "./logo.js";
export function apertura(){
  let vista=false;
  try{vista=sessionStorage.getItem("chesso.apertura")==="1";sessionStorage.setItem("chesso.apertura","1")}catch(e){}
  if(vista||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const d=document.createElement("div");
  d.className="ap";d.setAttribute("aria-hidden","true");
  let case_="";for(let i=0;i<9;i++)case_+=`<i class="${(Math.floor(i/3)+i%3)%2?"sc":"ch"}"></i>`;
  d.innerHTML=`<div class="ap-c"><div class="ap-sq">${case_}<img class="ap-n" src="${logoUrl()}" alt=""></div><b class="ap-t">Chesso</b></div>`;
  document.body.appendChild(d);
  const via=()=>{if(!d.isConnected)return;d.classList.add("via");setTimeout(()=>d.remove(),260)};
  d.addEventListener("pointerdown",via);
  setTimeout(via,1350);
}
