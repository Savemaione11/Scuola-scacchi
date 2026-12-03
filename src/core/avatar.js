/* Immagine del giocatore nei riquadri sopra e sotto la scacchiera (partita e revisione).
   - bot: il ritratto del personaggio (core/personaggi.js);
   - Chess.com: l'immagine profilo dall'API pubblica (senza chiave), tenuta da parte 7 giorni;
   - Lichess: il logo di Lichess (Simple Icons, CC0, in core/loghi.js);
   - «Tu»: l'immagine scelta nel Profilo;
   - tutti gli altri (amico online, PGN): l'iniziale del nome.
   Se un'immagine non arriva (senza Internet) resta l'iniziale. */
import { store } from "./store.js";
import { ritratto } from "./personaggi.js";
import { PATH as LOGHI } from "./loghi.js";
import { avatar as avatarProfilo, foto as fotoProfilo, sfondo as sfondoProfilo, figuraUrl } from "./aspetto.js";

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const iniziale = (nome) => esc((String(nome || "?").trim().match(/[\p{L}\p{N}]/u) || ["?"])[0].toUpperCase());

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

/* senza immagine su Chess.com: un omino nel nostro stile */
const OMINO = `<svg class="av-svg" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="12.5" r="5.5" fill="currentColor"/><path d="M5.5 30c.8-6.4 5-10 10.5-10s9.7 3.6 10.5 10z" fill="currentColor"/></svg>`;

/* Mette l'immagine nel quadratino .cav di un riquadro. g = { tipo: 'bot'|'chesscom'|'lichess'|'iniziale', nome, bot } */
export function mettiAvatar(box, g) {
  const cav = box?.querySelector(".cav"); if (!cav) return;
  const firma = JSON.stringify(g); if (cav.dataset.firma === firma) return;
  cav.dataset.firma = firma;
  cav.className = "cav av-" + g.tipo; cav.style.background = "";
  const ini = () => { cav.className = "cav av-iniziale"; cav.innerHTML = `<span>${iniziale(g.nome)}</span>`; };
  const svg = (x) => () => { if (cav.dataset.firma !== firma) return; cav.className = "cav av-svgc"; cav.innerHTML = x; };
  if (g.tipo === "bot") { cav.innerHTML = ritratto(g.bot); return; }
  if (g.tipo === "tu") {   // l'immagine scelta nel Profilo (foto o figura su sfondo)
    const a = avatarProfilo(), f = fotoProfilo();
    if (a === "foto" && f) { cav.innerHTML = `<img src="${esc(f)}" alt="">`; return; }
    cav.style.background = sfondoProfilo()[2];
    cav.innerHTML = `<img class="av-fig" src="${esc(figuraUrl(a === "foto" ? "cburnett:wN" : a))}" alt="">`; return;
  }
  if (g.tipo === "lichess") { cav.innerHTML = `<svg class="av-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${LOGHI.Lichess}"/></svg>`; return; }
  if (g.tipo === "iniziale") { ini(); return; }
  const riserva = svg(OMINO);
  riserva();
  const metti = (src) => {
    if (cav.dataset.firma !== firma) return;
    if (!src) return riserva();
    const i = new Image(); i.alt = ""; i.referrerPolicy = "no-referrer";
    // si mostra solo quando è arrivata: niente immagine rotta né salto
    i.onload = () => { if (cav.dataset.firma !== firma) return; cav.className = "cav av-" + g.tipo; cav.replaceChildren(i); };
    i.src = src;
  };
  if (g.tipo === "chesscom") fotoChessCom(g.nome).then(metti);
}

/* Chi è un giocatore di una partita salvata (revisione), dal sito da cui viene. */
export function chiE(partita, colore, avversari = []) {
  const nome = colore === "w" ? partita.bianco : partita.nero;
  const o = partita.origine;
  const sito = String(partita.intestazioni?.Site || "");   // anche un PGN incollato dice da dove viene
  if (nome !== "Tu" && (o === "Chess.com" || /chess\.com/i.test(sito))) return { tipo: "chesscom", nome };
  if (nome !== "Tu" && (o === "Lichess" || /lichess\.org/i.test(sito))) return { tipo: "lichess", nome };
  // bot: per nome, anche i vecchi nomi «Maia 1300»
  if (o === "Partita" && nome !== "Tu") { const a = avversari.find((x) => x.nome === nome || x.vecchi?.includes(nome) || `${x.id.split("-")[0] === "maia" ? "Maia" : "Stockfish"} ${x.elo}` === nome); if (a) return { tipo: "bot", nome, bot: a.id }; }
  if (nome === "Tu") return { tipo: "tu", nome };
  return { tipo: "iniziale", nome };
}
