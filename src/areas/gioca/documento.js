/* Tasti a icona della partita (stessa misura, in riga sotto la scacchiera) e finestra «documento»:
   l'elenco delle mosse e, se l'analisi è accesa, il giudizio completo della mia ultima mossa.
   Icone Lucide (ISC): file-text, lightbulb, ellipsis. */
import { chiudiConIndietro } from "../allenamento/giorno.js";

const svg = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const DOCUMENTO = svg(`<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>`);
export const LAMPADINA = svg(`<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>`);
export const PUNTINI = svg(`<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>`);

export const tastoDoc = (id = "gdoc") => `<button type="button" class="btn g-ico" id="${id}" aria-label="Mosse e analisi" title="Mosse e analisi">${DOCUMENTO}</button>`;

let aperta = null;
export function chiudiDocumento() { const d = aperta; aperta = null; if (!d) return; d._storia?.(); try { d.close(); } catch { /* già chiusa */ } d.remove(); }
/* corpo: html già pronto; lega(d): collega i tasti dentro la finestra */
export function apriDocumento(corpo, lega) {
  chiudiDocumento();
  const d = document.createElement("dialog");
  d.className = "gf gq";
  d.setAttribute("aria-label", "Mosse e analisi");
  d.innerHTML = `<button class="gf-x" type="button" aria-label="Chiudi">✕</button>${corpo}`;
  d.querySelector(".gf-x").onclick = chiudiDocumento;
  d.addEventListener("click", (e) => { if (e.target === d) chiudiDocumento(); });
  d.addEventListener("cancel", (e) => { e.preventDefault(); chiudiDocumento(); });
  document.body.append(d);
  aperta = d;
  try { d.showModal(); } catch { d.setAttribute("open", ""); }
  lega?.(d);
  const mv = d.querySelector(".moves"); if (mv) mv.scrollTop = mv.scrollHeight;
  d._storia = chiudiConIndietro(() => { d._storia = null; chiudiDocumento(); });   // il gesto «indietro» chiude la finestra
  return d;
}
