/* Icone delle sezioni: un oggetto che dice di che cosa parla la sezione (la colonna, il cervello, la bandiera…),
   disegnato come le figurine dei diagrammi di scacchi: bianco pieno con contorno nero, su una casa di legno.
   Tela 45x45 come i pezzi; dove l'oggetto è un pezzo vero si usa direttamente il pezzo. */
import {pezzoUrl} from "../../core/pezzi.js";
import {MOTO_SEZIONE} from "../../core/moto-icone.js";
const spada='<path d="M20.5 28V10l2-4 2 4v18z"/><path d="M16 28h13v3H16z"/><path d="M21 31h3v5.5h-3z"/><circle cx="22.5" cy="38" r="2"/>';
const FIG={
  fondamenti:'<path d="M22.5 38V20" fill="none"/><path d="M22.5 25c-8 0-13.5-5-13.5-13 8 0 13.5 5 13.5 13z"/><path d="M22.5 20c0-8 5.5-13 13.5-13 0 8-5.5 13-13.5 13z"/><path d="M12 38.500h21" fill="none" stroke-width="2.2"/>',
  aperture:'<path d="M22.5 13C18 10 12 10 7 11.500V34c5-1.5 11-1.5 15.5 1.500C27 32.5 33 32.5 38 34V11.500C33 10 27 10 22.5 13z"/><path d="M22.5 13v22.500M11 16.500c3-.6 5.5-.4 8 .5M11 21.500c3-.6 5.5-.4 8 .5M26 17c2.5-.9 5-1.1 8-.5M26 22c2.5-.9 5-1.1 8-.5" fill="none"/>',
  tattica:`<g class="mi-sp1"><g transform="rotate(45 22.5 22.5)">${spada}</g></g><g class="mi-sp2"><g transform="rotate(-45 22.5 22.5)">${spada}</g></g>`,
  matti:'<path d="M9.5 33L7 14.500l8.5 8L22.5 9l7 13.5 8.5-8L35.5 33z"/><path d="M9.5 33h26v5h-26z"/><circle cx="7" cy="13.5" r="2"/><circle cx="22.5" cy="8" r="2"/><circle cx="38" cy="13.5" r="2"/>',
  calcolo:'<path d="M22.5 9c-3.5-2.5-9-1.5-10 2.5-4 1-6 5.5-4 9-3 3.5-1.5 9 2.5 10.5 1 4.5 6.5 7 11.5 4.5 5 2.5 10.5 0 11.5-4.5 4-1.5 5.5-7 2.5-10.5 2-3.5 0-8-4-9-1-4-6.5-5-10-2.500z"/><path d="M22.5 9v26.500M22.5 16c-3.5 0-5.5-2-6-4M22.5 24c-4.5 0-8.5-2-9.5-5.500M22.5 30.500c-3.5 0-5.5-2-6.5-4M22.5 16c3.5 0 5.5-2 6-4M22.5 24c4.5 0 8.5-2 9.5-5.500M22.5 30.500c3.5 0 5.5-2 6.5-4" fill="none"/>',
  pedoni:"@wp",
  case:'<circle cx="22.5" cy="22.5" r="15.5"/><circle cx="22.5" cy="22.5" r="9.5"/><circle cx="22.5" cy="22.5" r="3.5" fill="#000"/>',
  pezzi:"@wn",
  centro:'<path d="M10 7.500h25v5H10z"/><path d="M14 12.500h17V33H14z"/><path d="M18.25 12.500V33M22.5 12.500V33M26.75 12.500V33" fill="none"/><path d="M11 33h23v3H11z"/><path d="M8 36h29v3.500H8z"/>',
  piani:'<path d="M7 12l10-4 11 4 10-4v25l-10 4-11-4-10 4z"/><path d="M17 8v25M28 12v25" fill="none"/><path d="M10.5 29l3-3m0 3l-3-3M20 24.500l3-2M25.5 20l2.5-1.500M31 17l3-2" fill="none" stroke-width="1.3"/>',
  attacco:'<path d="M22.5 6c1.5 7 10.5 11 10.5 21 0 6.5-4.5 12-10.5 12S12 33.5 12 27c0-5 3-8 4.5-12 2 3 3 4 4 5 1-5 0-10 2-14z"/><path d="M22.5 36c-3 0-5-2.5-5-5 0-3.5 3.5-5 5-8.5 1.5 3.5 5 5 5 8.5 0 2.5-2 5-5 5z"/>',
  finali:'<path d="M12 8h25v18H12z"/><path d="M12 8h6.250v6H12zM24.5 8h6.250v6H24.500zM18.25 14h6.250v6h-6.250zM30.75 14H37v6h-6.250zM12 20h6.250v6H12zM24.5 20h6.250v6H24.500z" fill="#000" stroke="none"/><path d="M12 8h25v18H12z" fill="none"/><path d="M11 6v33" fill="none" stroke-width="2.6"/>',
  composizione:'<path d="M16 7h13l3.5 15L22.5 39 12.5 22z"/><path d="M22.5 39V24.5" fill="none"/><circle cx="22.5" cy="22" r="2.4" fill="#000"/><path d="M14.5 13h16" fill="none"/>',
  storia:'<path d="M19 12c-6-1-8 3-5.5 7M26 12c6-1 8 3 5.5 7" fill="none"/><path d="M19 10v4c-7 3-9 9-7 14 1.5 4 5 7 7 8h7c2-1 5.5-4 7-8 2-5 0-11-7-14v-4z"/><path d="M17 7h11v3H17z"/><path d="M17 36h11v3H17z"/><path d="M12.5 22.500h20M13 27h19" fill="none"/>',
  mente:'<path d="M11 10.500h8V15h-8z"/><path d="M26 12.500h8V15h-8z"/><path d="M6 15h33v22.500H6z"/><circle cx="14.5" cy="26.25" r="6.2"/><circle cx="30.5" cy="26.25" r="6.2"/><path d="M14.5 26.250V22M14.5 26.250l2.8 1.600M30.5 26.250V22M30.5 26.250l-3-2.3" fill="none"/>',
  salvati:'<path d="M13 7h19v32l-9.5-8-9.5 8z"/><path d="M17.5 13h10M17.5 18h10" fill="none"/>',
  errori:'<circle cx="22.5" cy="22.5" r="14"/><path d="M16.5 16.5l12 12M28.5 16.5l-12 12" fill="none" stroke-width="2.6"/>',
  ripasso:'<path d="M33.5 17.5a12 12 0 0 0-21.5-.5" fill="none" stroke-width="2.6"/><path d="M11.5 27.5a12 12 0 0 0 21.5.5" fill="none" stroke-width="2.6"/><path d="M10.5 10.5v7h7" fill="none" stroke-width="2.6"/><path d="M34.5 34.5v-7h-7" fill="none" stroke-width="2.6"/>',
  preferiti:'<path d="M22.5 7l4.6 9.4 10.4 1.5-7.5 7.3 1.8 10.3-9.3-4.9-9.3 4.9 1.8-10.3-7.5-7.3 10.4-1.5z"/>',
  maestri:'<path d="M14 10H8c0 6 2 10 7 11M31 10h6c0 6-2 10-7 11" fill="none"/><path d="M14 7.500h17V17c0 6-4 10-8.5 10S14 23 14 17z"/><path d="M20.5 27h4v6h-4z"/><path d="M15 33h15v5.500H15z"/>'
};
const ORD=Object.keys(FIG);
/* colori delle icone: toni pieni e caldi, uno per argomento, ripresi anche in Allenamento */
export const COLORE={fondamenti:"#4f8a3c",aperture:"#1c5c9c",tattica:"#b5523b",matti:"#b8862b",calcolo:"#2f7d7a",pedoni:"#6b7b3a",
  case:"#c9692c",pezzi:"#4d6b7a",centro:"#8a5a3c",piani:"#7a4f86",attacco:"#c2412f",finali:"#3f7a4f",composizione:"#5b5f9a",
  storia:"#9a6a2e",mente:"#3d6f8f",salvati:"#76573a",preferiti:"#1c5c9c",maestri:"#b8862b",errori:"#c9692c",ripasso:"#4d6b7a"};
export function iconaSezione(id){
  const k=FIG[id]?id:"fondamenti",f=FIG[k];
  const fig=f[0]==="@"?`<image href="${pezzoUrl(f[1],f[2],"cburnett")}" x="1.5" y="1.5" width="42" height="42"/>`
    :`<g fill="#fff" stroke="#000" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">${f}</g>`;
  /* casa colorata con una leggera scacchiera in trasparenza: resta «da scacchi» ma ogni argomento ha il suo colore */
  const col=COLORE[k]||"var(--legno)";
  return `<svg class="ic-sez" viewBox="0 0 45 45" aria-hidden="true"><rect width="45" height="45" rx="7" fill="${col}"/>`+
    `<path d="M0 0h11v11H0zM22 0h11v11H22zM11 11h11v11H11zM33 11h12v11H33zM0 22h11v11H0zM22 22h11v11H22zM11 33h11v12H11zM33 33h12v12H33z" fill="#fff" opacity=".09"/>`+
    `<g class="ic-fig" data-mv="${MOTO_SEZIONE[k]||"pulsa"}">${fig}</g></svg>`;
}
