import "./styles/tokens.css";
import "./styles/app.css";
import * as scuola from "./areas/scuola/index.js";
import * as allenamento from "./areas/allenamento/index.js";
import * as aperture from "./areas/aperture/index.js";
import * as gioca from "./areas/gioca/index.js";
import * as biblioteca from "./areas/biblioteca/index.js";
import * as profilo from "./areas/profilo/index.js";

/* Registro delle aree: ognuna esporta mount(el, ctx) e unmount(). */
const AREAS={scuola,allenamento,aperture,gioca,biblioteca,profilo};
const app=document.querySelector("#app");
let current=null;

/* Voci del menu: barra laterale su PC, barra in basso su telefono. */
const SVG=(d)=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const NAV=[
  {id:"scuola",label:"Scuola",short:"Scuola",icon:'<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2z"/><path d="M22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>'},
  {id:"allenamento",label:"Allenamento",short:"Allenati",icon:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'},
  {id:"aperture",label:"Aperture",short:"Aperture",icon:'<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 7v10M16.5 9.5C14 13 8 13 6 17"/>'},
  {id:"gioca",label:"Gioca e analizza",short:"Gioca",icon:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 12h18M12 3v18"/>'},
  {id:"biblioteca",label:"Biblioteca",short:"Biblioteca",icon:'<path d="M4 4h4v16H4zM10 4h4v16h-4z"/><path d="M15.5 5.2l3.4-.9 3.1 15-3.4.9z"/>'},
  {id:"profilo",label:"Progressi",short:"Progressi",icon:'<path d="M3 20h18M6 16v-5M11 16V6M16 16v-8"/>'}
];
const voce=(n,short)=>`<a href="#${n.id}" data-v="${n.id}" data-area="${n.id}">${SVG(n.icon)}<span>${short?n.short:n.label}</span></a>`;
document.querySelector("#sidenav").innerHTML=NAV.map(n=>voce(n,false)).join("");
document.querySelector("#bottomnav").innerHTML=NAV.map(n=>voce(n,true)).join("");

function route(){
  const [name,...rest]=(location.hash||"#scuola").slice(1).split("/");
  const key=AREAS[name]?name:"scuola";
  const sub=key===name?rest.join("/"):"";
  document.querySelectorAll("[data-v]").forEach(a=>{const on=a.dataset.v===key;a.classList.toggle("on",on);if(on)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  document.body.dataset.area=key;
  /* in lezione (o altra pagina a tutto schermo) si nasconde la barra in basso su telefono */
  document.body.classList.toggle("focus",key==="scuola"&&sub!==""&&sub!=="mappa");
  if(current&&current.unmount)current.unmount();
  current=AREAS[key];
  app.innerHTML="";
  current.mount(app,{sub});
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);
route();
