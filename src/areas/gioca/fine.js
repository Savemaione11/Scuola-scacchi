// Finestra di fine partita: esito, motivo, giocatori e poche azioni. Vale per le partite contro il computer e per quelle online.
// Si chiude con la ✕, con Esc o toccando fuori: la scacchiera resta com'è e nel pannello restano le stesse azioni.
import { Sound } from "../../core/sound.js";
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const MOTIVI = {
  matto: "per scacco matto", tempo: "per tempo", abbandono: "per abbandono", accordo: "per accordo",
  stallo: "per stallo", materiale: "per materiale insufficiente", ripetizione: "per triplice ripetizione", cinquanta: "per la regola delle 50 mosse",
};

/** Ricava il motivo da un testo d'esito già scritto (partite contro il computer). */
export function motivoDaTesto(t) {
  const s = String(t).toLowerCase();
  if (s.includes("matto")) return "matto";
  if (s.includes("tempo")) return "tempo";
  if (s.includes("abbandon")) return "abbandono";
  if (s.includes("stallo")) return "stallo";
  if (s.includes("materiale")) return "materiale";
  if (s.includes("ripetizione")) return "ripetizione";
  if (s.includes("50 mosse")) return "cinquanta";
  if (s.includes("accordo")) return "accordo";
  return null;
}

let aperta = null;
export function chiudiFine() { if (aperta) { const d = aperta; aperta = null; d.close(); d.remove(); } }

/**
 * opz: { risultato: "1-0"|"0-1"|"1/2-1/2", mio: "w"|"b", motivo, bianco, nero, nota?, azioni: [{ t, pri?, fn }] }
 * Si apre con un attimo di ritardo, perché si veda l'ultima mossa sulla scacchiera.
 */
export function mostraFine(opz, ritardo = 700) {
  chiudiFine();
  const { risultato, mio, motivo, bianco, nero } = opz;
  const patta = risultato === "1/2-1/2";
  const vinto = !patta && risultato === (mio === "w" ? "1-0" : "0-1");
  const esito = patta ? "patta" : vinto ? "vinta" : "persa";
  const titolo = patta ? "Patta" : vinto ? "Hai vinto!" : "Hai perso";
  const punti = patta ? ["½", "½"] : risultato === "1-0" ? ["1", "0"] : ["0", "1"];
  const gioc = (nome, col, p) => `<div class="gf-g${!patta && p === "1" ? " su" : ""}"><i class="gf-pz gf-${col}" aria-hidden="true"></i><span>${esc(nome)}</span><b>${p}</b></div>`;
  const d = document.createElement("dialog");
  d.className = `gf gf-${esito}`;
  d.setAttribute("aria-labelledby", "gfT");
  d.innerHTML = `<button class="gf-x" type="button" aria-label="Chiudi e guarda la scacchiera">✕</button>
    <div class="gf-testa"><h2 id="gfT">${titolo}</h2>${motivo && MOTIVI[motivo] ? `<p>${MOTIVI[motivo]}</p>` : ""}</div>
    <div class="gf-gioc">${gioc(bianco, "w", punti[0])}${gioc(nero, "b", punti[1])}</div>
    ${opz.nota ? `<p class="gf-nota">${esc(opz.nota)}</p>` : ""}
    <div class="gf-az">${opz.azioni.map((a, i) => `<button type="button" class="btn${a.pri ? " pri" : ""}" data-i="${i}">${esc(a.t)}</button>`).join("")}</div>`;
  d.querySelector(".gf-x").onclick = chiudiFine;
  d.querySelectorAll("[data-i]").forEach((b) => b.onclick = () => { chiudiFine(); opz.azioni[+b.dataset.i].fn(); });
  d.addEventListener("click", (e) => { if (e.target === d) chiudiFine(); });
  d.addEventListener("cancel", (e) => { e.preventDefault(); chiudiFine(); });
  const tempo = setTimeout(() => {
    if (aperta !== d) return;
    document.body.append(d);
    Sound.esito("fine");
    try { d.showModal(); } catch { d.setAttribute("open", ""); }
    d.querySelector(".gf-az .pri, .gf-az .btn")?.focus();
  }, ritardo);
  aperta = d;
  // se si cambia pagina prima o dopo l'apertura, la finestra sparisce
  const via = () => { clearTimeout(tempo); if (aperta === d) chiudiFine(); removeEventListener("hashchange", via); };
  addEventListener("hashchange", via);
}
