import {img3d} from "./icons.js";
/* Pagina provvisoria di un'area ancora in costruzione. Ogni area la sostituisce con la propria interfaccia. */
export function renderPlaceholder(el,a){
  el.innerHTML=`<section class="area"><header class="ahead"><span class="atile">${img3d(document.body.dataset.area||"scuola")}</span><div><div class="eyebrow">In costruzione</div><h1>${a.t}</h1></div></header><p class="lead">${a.d}</p>
   <div class="feat">${a.f.map(([t,d])=>`<div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
   ${a.s.length?`<div class="eyebrow">Risorse previste</div><ul class="src">${a.s.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul>`:''}</section>`;
}
