/* Frecce per sfogliare le mosse sotto le scacchiere: un solo disegno in tutta l'app
   (Revisione, Scuola, Biblioteca, Partite dei maestri, puzzle del giorno, Esplora aperture).
   Stile in src/styles/frecce.css: non dare misure proprie ai tasti nelle singole aree.
   freccia("ind", 'id="ind"')  → un tasto;  frecce({tasti, attr, mezzo})  → il gruppo centrato. */
const D = { ini: "M18 5l-7 7 7 7M7 5v14", ind: "M15 5l-7 7 7 7", av: "M9 5l7 7-7 7", fine: "M6 5l7 7-7 7M17 5v14" };
const NOME = { ini: "Inizio", ind: "Mossa precedente", av: "Mossa successiva", fine: "Fine" };

export const freccia = (k, attr = "") =>
  `<button type="button" class="btn frc-b" data-frc="${k}" aria-label="${NOME[k]}" title="${NOME[k]}" ${attr}><svg class="frc" viewBox="0 0 24 24" aria-hidden="true"><path d="${D[k]}"/></svg></button>`;

/** tasti: quali frecce (in ordine); attr: attributi extra per tasto ({ind:'id="x"'}); mezzo: html fra ← e → (es. il numero della mossa). */
export function frecce({ tasti = ["ini", "ind", "av", "fine"], attr = {}, mezzo = "", cls = "" } = {}) {
  let h = "";
  for (const k of tasti) { h += freccia(k, attr[k] || ""); if (k === "ind" && mezzo) h += mezzo; }
  return `<div class="frecce${cls ? " " + cls : ""}" role="group" aria-label="Sfoglia le mosse">${h}</div>`;
}
