/* «Chi muove»: un solo componente per tutta l'app (Gioca, Puzzle, Puzzle del giorno, Scuola, Finali, Aperture,
   Partite dei maestri, Revisione). Pallino pieno del colore (.pal, bordino per tema) e testo scuro in grassetto.
   Posto unico: prima riga della colonna accanto alla scacchiera. Su PC sta a fianco del bordo alto della scacchiera,
   sul telefono (colonna sotto la scacchiera) subito sotto di essa. Stile in styles/chimuove.css. */
const NOME = { w: "Bianco", b: "Nero" };
const col = t => (t === "b" ? "b" : "w");

/* contenuto: pallino + testo («Muove il Bianco» se non si passa altro) */
export const chiMuoveHtml = (t, testo) =>
  `<i class="pal pal-${col(t)}" aria-hidden="true"></i><span>${testo ?? `Muove il ${NOME[col(t)]}`}</span>`;

/* riga vuota da mettere in cima alla colonna; la si riempie con scriviChiMuove */
export const rigaChiMuove = (attr = "") => `<p class="chi-muove" data-chi aria-live="polite" ${attr}></p>`;

/* t = "w" | "b"; senza t (o con testo senza pallino: t = null) la riga mostra solo il testo o si nasconde */
export function scriviChiMuove(el, t, testo) {
  if (!el) return;
  allinea(el);
  if (t == null && !testo) { el.innerHTML = ""; el.hidden = true; return; }
  el.hidden = false;
  el.innerHTML = t == null ? `<span>${testo}</span>` : chiMuoveHtml(t, testo);
}

/* PC: la riga è una colonna accanto alla scacchiera (styles/chimuove.css) e il testo sta a metà della sua altezza.
   Altezza e distanza dall'alto si prendono dalla scacchiera vera, così resta centrato anche quando sopra
   la scacchiera c'è altro (la riga del giocatore in Revisione) o la scacchiera è più piccola della colonna. */
const PC = typeof matchMedia === "function" ? matchMedia("(min-width:901px)") : null;
function allinea(el) {
  if (el._allinea || typeof ResizeObserver !== "function") return;
  const les = el.parentElement;
  if (!les?.classList.contains("lesson")) return;
  const fit = () => {
    const bb = les.querySelector(".boardbox");
    if (!bb || !PC?.matches) { el.style.removeProperty("margin-top"); el.style.removeProperty("height"); return; }
    const a = bb.getBoundingClientRect(), l = les.getBoundingClientRect();
    const z = les.offsetHeight ? l.height / les.offsetHeight : 1; // schermi grandi: la pagina è ingrandita con zoom
    el.style.marginTop = Math.max(0, Math.round((a.top - l.top) / z)) + "px";
    el.style.height = Math.round(a.height / z) + "px";
  };
  el._allinea = new ResizeObserver(fit);
  el._allinea.observe(les);
  const bb = les.querySelector(".boardbox"); if (bb) el._allinea.observe(bb);
  fit();
}
