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

function route(){
  const [name,...rest]=(location.hash||"#scuola").slice(1).split("/");
  const key=AREAS[name]?name:"scuola";
  const sub=key===name?rest.join("/"):"";
  document.querySelectorAll("#tabs a").forEach(a=>a.classList.toggle("on",a.dataset.v===key));
  if(current&&current.unmount)current.unmount();
  current=AREAS[key];
  app.innerHTML="";
  current.mount(app,{sub});
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);
route();
