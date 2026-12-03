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
  if (t == null && !testo) { el.innerHTML = ""; el.hidden = true; return; }
  el.hidden = false;
  el.innerHTML = t == null ? `<span>${testo}</span>` : chiMuoveHtml(t, testo);
}
