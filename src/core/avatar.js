/* Immagine del giocatore nei riquadri sopra e sotto la scacchiera (partita e revisione).
   - bot: un robottino disegnato qui, diverso per ogni avversario (colore e dettagli crescono col livello);
   - Chess.com: l'immagine profilo dall'API pubblica (senza chiave), tenuta da parte 7 giorni;
   - Lichess: l'icona di Lichess, presa dal sito (non sta nel repository);
   - tutti gli altri (amico online, PGN, «Tu»): l'iniziale del nome.
   Se un'immagine non arriva (senza Internet) resta l'iniziale. */
import { store } from "./store.js";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const iniziale = (nome) => esc((String(nome || "?").trim().match(/[\p{L}\p{N}]/u) || ["?"])[0].toUpperCase());

/* livelli dei bot (0 = il più facile): colore della testa, occhi, antenne, bocca */
const BOT = [
  { c: "#7cb86a", occhi: "tondi", ant: 1, bocca: "sorriso" },   // Il primo giorno
  { c: "#5fa8a0", occhi: "tondi", ant: 1, bocca: "sorriso" },   // Sa muovere i pezzi
  { c: "#4f8fd8", occhi: "tondi", ant: 1, bocca: "dritta" },    // Apprendista
  { c: "#3f6fd0", occhi: "ovali", ant: 2, bocca: "dritta" },    // Allievo
  { c: "#8a6ad6", occhi: "ovali", ant: 2, bocca: "dritta" },    // Maia
  { c: "#d08a3a", occhi: "fessure", ant: 2, bocca: "griglia" }, // Stockfish
  { c: "#c9483f", occhi: "fessure", ant: 3, bocca: "griglia" }, // Stockfish al massimo
];
const FAMIGLIA = { "deb-400": 0, "deb-600": 1, "deb-800": 2, "deb-1000": 3, "sf-2200": 5, "sf-2800": 5, "sf-max": 6 };
export const livelloBot = (id) => FAMIGLIA[id] ?? (String(id).startsWith("maia") ? 4 : 2);

export function robot(livello) {
  const b = BOT[Math.max(0, Math.min(BOT.length - 1, livello))];
  const scuro = "#1f2430";
  const occhi = b.occhi === "tondi" ? `<circle cx="12.5" cy="17" r="2.6" fill="${scuro}"/><circle cx="19.5" cy="17" r="2.6" fill="${scuro}"/>`
    : b.occhi === "ovali" ? `<rect x="10" y="15" width="5" height="4" rx="2" fill="${scuro}"/><rect x="17" y="15" width="5" height="4" rx="2" fill="${scuro}"/>`
      : `<rect x="9.5" y="16" width="6" height="2.2" rx="1.1" fill="${scuro}"/><rect x="16.5" y="16" width="6" height="2.2" rx="1.1" fill="${scuro}"/>`;
  const bocca = b.bocca === "sorriso" ? `<path d="M12.5 22.2q3.5 2.6 7 0" fill="none" stroke="${scuro}" stroke-width="1.6" stroke-linecap="round"/>`
    : b.bocca === "dritta" ? `<rect x="12.5" y="22" width="7" height="1.7" rx=".85" fill="${scuro}"/>`
      : `<rect x="11.5" y="21.3" width="9" height="3.4" rx="1" fill="${scuro}"/><path d="M14.5 21.3v3.4M17.5 21.3v3.4" stroke="${b.c}" stroke-width="1"/>`;
  const xs = b.ant === 1 ? [16] : b.ant === 2 ? [11.5, 20.5] : [10, 16, 22];
  const ant = xs.map((x) => `<path d="M${x} 9.5V5.5" stroke="${scuro}" stroke-width="1.6" stroke-linecap="round"/><circle cx="${x}" cy="4.6" r="1.8" fill="${b.c}" stroke="${scuro}" stroke-width="1.2"/>`).join("");
  return `<svg class="av-bot" viewBox="0 0 32 32" aria-hidden="true">${ant}<rect x="6" y="9.5" width="20" height="18" rx="5" fill="${b.c}" stroke="${scuro}" stroke-width="1.6"/><rect x="3.5" y="15" width="2.5" height="6" rx="1.2" fill="${scuro}"/><rect x="26" y="15" width="2.5" height="6" rx="1.2" fill="${scuro}"/>${occhi}${bocca}</svg>`;
}

/* immagine profilo di Chess.com (null se non c'è); si ricorda per 7 giorni, anche l'assenza */
const SETTE = 7 * 864e5, inVolo = new Map();
export function fotoChessCom(nome) {
  const k = String(nome || "").toLowerCase().trim(); if (!k || !/^[\w-]{2,30}$/.test(k)) return Promise.resolve(null);
  const cache = store.get("gioca.avatar", {});
  if (cache[k] && Date.now() - cache[k].t < SETTE) return Promise.resolve(cache[k].u || null);
  if (inVolo.has(k)) return inVolo.get(k);
  const p = fetch(`https://api.chess.com/pub/player/${encodeURIComponent(k)}`)
    .then((r) => (r.ok ? r.json() : r.status === 404 ? {} : Promise.reject()))
    .then((j) => {
      const u = typeof j.avatar === "string" && /^https:\/\//.test(j.avatar) ? j.avatar : null;
      const c = store.get("gioca.avatar", {}); c[k] = { u, t: Date.now() };
      // al massimo 60 nomi: si tengono i più recenti
      store.set("gioca.avatar", Object.fromEntries(Object.entries(c).sort((a, b) => b[1].t - a[1].t).slice(0, 60)));
      return u;
    })
    .catch(() => null)
    .finally(() => inVolo.delete(k));
  inVolo.set(k, p); return p;
}

const LICHESS = "https://lichess.org/favicon.ico";
/* senza immagine su Chess.com: un omino nel nostro stile; se l'icona di Lichess non arriva: un cavallo */
const OMINO = `<svg class="av-svg" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="12.5" r="5.5" fill="currentColor"/><path d="M5.5 30c.8-6.4 5-10 10.5-10s9.7 3.6 10.5 10z" fill="currentColor"/></svg>`;
const CAVALLO = `<svg class="av-svg" viewBox="0 0 32 32" aria-hidden="true"><path d="M10 27h13c.2-4.2-1.4-7.2-3.2-9.6l3.4 1.6c1.2.6 2.4-.2 2.4-1.5-.6-4.6-3.6-9.6-9.3-10.9L15 4l-1.6 2.8C9.6 8.7 8 12.6 8.4 16.2c.2 1.8 1.6 2.6 2.8 1.8l2.2-1.5c.2 2.8-1.6 5.6-3.4 10.5z" fill="currentColor"/></svg>`;

/* Mette l'immagine nel quadratino .cav di un riquadro. g = { tipo: 'bot'|'chesscom'|'lichess'|'iniziale', nome, bot } */
export function mettiAvatar(box, g) {
  const cav = box?.querySelector(".cav"); if (!cav) return;
  const firma = JSON.stringify(g); if (cav.dataset.firma === firma) return;
  cav.dataset.firma = firma;
  cav.className = "cav av-" + g.tipo;
  const ini = () => { cav.className = "cav av-iniziale"; cav.innerHTML = `<span>${iniziale(g.nome)}</span>`; };
  const svg = (x) => () => { if (cav.dataset.firma !== firma) return; cav.className = "cav av-svgc"; cav.innerHTML = x; };
  if (g.tipo === "bot") { cav.innerHTML = robot(livelloBot(g.bot)); return; }
  if (g.tipo === "iniziale") { ini(); return; }
  const riserva = svg(g.tipo === "lichess" ? CAVALLO : OMINO);
  riserva();
  const metti = (src) => {
    if (cav.dataset.firma !== firma) return;
    if (!src) return riserva();
    const i = new Image(); i.alt = ""; i.referrerPolicy = "no-referrer";
    // si mostra solo quando è arrivata: niente immagine rotta né salto
    i.onload = () => { if (cav.dataset.firma !== firma) return; cav.className = "cav av-" + g.tipo; cav.replaceChildren(i); };
    i.src = src;
  };
  if (g.tipo === "lichess") metti(LICHESS);
  else if (g.tipo === "chesscom") fotoChessCom(g.nome).then(metti);
}

/* Chi è un giocatore di una partita salvata (revisione), dal sito da cui viene. */
export function chiE(partita, colore, avversari = []) {
  const nome = colore === "w" ? partita.bianco : partita.nero;
  const o = partita.origine;
  const sito = String(partita.intestazioni?.Site || "");   // anche un PGN incollato dice da dove viene
  if (nome !== "Tu" && (o === "Chess.com" || /chess\.com/i.test(sito))) return { tipo: "chesscom", nome };
  if (nome !== "Tu" && (o === "Lichess" || /lichess\.org/i.test(sito))) return { tipo: "lichess", nome };
  if (o === "Partita" && nome !== "Tu") { const a = avversari.find((x) => x.nome === nome); if (a) return { tipo: "bot", nome, bot: a.id }; }
  return { tipo: "iniziale", nome: nome === "Tu" ? store.get("profilo.nome", "") || "Tu" : nome };
}
