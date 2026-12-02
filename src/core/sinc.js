/* Salvataggio automatico dei progressi (facoltativo).
   I progressi restano nell'archivio del browser come sempre; in più, se l'utente lo attiva,
   ogni modifica viene copiata su un piccolo server gratuito (server/sinc-worker.js) e
   ripresa dagli altri dispositivi collegati con lo stesso codice. Niente account, niente password.

   Unione: per ogni chiave vince la modifica più recente. Per saperlo si annota l'ora di ogni
   scrittura nell'archivio (le chiavi «sinc.*» non fanno parte dei progressi e non si esportano). */
import {nostra, salvaCopia} from "./backup.js";

/* Indirizzo del server. Vuoto = funzione non ancora disponibile.
   Per le prove si può impostare a mano: localStorage["sinc.server"] = "http://localhost:8787". */
const SERVER_PREDEFINITO = "https://scuola-scacchi-sinc.savemaione11.workers.dev";
const K_STATO = "sinc.stato", K_TEMPI = "sinc.tempi";
const ATTESA = 4000;           // dopo una modifica si aspetta un attimo, per raccogliere le successive
const OGNI = 3 * 60_000;       // controllo periodico mentre l'app è aperta

const P = Storage.prototype, scrivi = P.setItem, leggi = P.getItem, togli = P.removeItem;
let ls = null;
try { ls = window.localStorage; } catch (e) { /* archivio bloccato */ }

const json = (k, d) => { try { const v = ls && leggi.call(ls, k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const metti = (k, v) => { try { ls && scrivi.call(ls, k, JSON.stringify(v)); } catch (e) {} };

let tempi = json(K_TEMPI, {});
let stato = json(K_STATO, null);        // {codice, id, rev, sporche:[], ultima, errore}
const ascolti = new Set();
let timer = 0, timerTempi = 0, inCorso = null, ancora = false, ritenta = 0, suCambio = null;

export const server = () => { try { return leggi.call(ls, "sinc.server") || SERVER_PREDEFINITO; } catch (e) { return SERVER_PREDEFINITO; } };
export const disponibile = () => !!server() && !!(window.crypto && crypto.subtle) && !!ls;
export const attivo = () => !!(stato && stato.codice);
export const info = () => stato ? {codice: stato.codice, ultima: stato.ultima || 0, errore: stato.errore || "", inAttesa: (stato.sporche || []).length, inCorso: !!inCorso} : null;
export function ascolta(fn) { ascolti.add(fn); return () => ascolti.delete(fn); }
const avvisa = () => [...ascolti].forEach((f) => { try { f(info()); } catch (e) {} });

const salvaTempi = () => { clearTimeout(timerTempi); timerTempi = 0; metti(K_TEMPI, tempi); };
const salvaStato = () => metti(K_STATO, stato);

/* ---- annotare le modifiche ---- */
function segna(k) {
  tempi[k] = Math.max(Date.now(), (tempi[k] || 0) + 1);
  if (!timerTempi) timerTempi = setTimeout(salvaTempi, 800);
  if (attivo()) {
    if (!stato.sporche.includes(k)) { stato.sporche.push(k); salvaStato(); }
    clearTimeout(timer); timer = setTimeout(() => sincronizza("modifica"), ATTESA);
  }
}
if (ls) {
  P.setItem = function (k, v) {
    if (this !== ls || !nostra(k)) return scrivi.call(this, k, v);
    const prima = leggi.call(this, k);
    scrivi.call(this, k, v);
    if (prima !== String(v)) segna(k);
  };
  P.removeItem = function (k) {
    if (this !== ls || !nostra(k)) return togli.call(this, k);
    const prima = leggi.call(this, k);
    togli.call(this, k);
    if (prima !== null) segna(k);
  };
}

/* ---- codice ---- */
const ALFABETO = "ABCDEFGHJKMNPQRSTVWXYZ23456789";   // senza lettere che si confondono (I L O U 0 1)
function nuovoCodice() {
  const r = crypto.getRandomValues(new Uint8Array(16));
  let s = "";
  for (let i = 0; i < 16; i++) s += ALFABETO[r[i] % ALFABETO.length];
  return s.match(/.{4}/g).join("-");
}
/* Accetta il codice da solo, con o senza trattini e spazi, o dentro un link. */
export function normalizza(testo) {
  const t = String(testo || "").toUpperCase();
  const m = t.match(/#PROFILO\/SINC\/([A-Z0-9-]+)/);
  const nudo = (m ? m[1] : t).replace(/[^A-Z0-9]/g, "");
  if (nudo.length !== 16 || [...nudo].some((c) => !ALFABETO.includes(c))) return null;
  return nudo.match(/.{4}/g).join("-");
}
async function impronta(codice) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("scuola-scacchi:" + codice));
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
export const link = () => attivo() ? `${location.origin}${location.pathname}#impostazioni/sinc/${stato.codice}` : "";

function tutteLeChiavi() {
  const k = [];
  try { for (let i = 0; i < ls.length; i++) { const x = ls.key(i); if (nostra(x)) k.push(x); } } catch (e) {}
  return k;
}

/* Attiva su questo dispositivo con un codice nuovo: tutto quello che c'è va sul server. */
export async function attiva() {
  const codice = nuovoCodice();
  stato = {codice, id: await impronta(codice), rev: 0, sporche: tutteLeChiavi(), ultima: 0, errore: ""};
  salvaStato(); avvisa();
  return sincronizza("attivazione");
}
/* Collega questo dispositivo a un codice esistente: i progressi si uniscono
   (per ogni voce vince la più recente). Prima si tiene una copia per poter tornare indietro. */
export async function collega(testo) {
  const codice = normalizza(testo);
  if (!codice) throw new Error("Il codice non è valido: sono 16 caratteri, per esempio ABCD-EFGH-JKMN-PQRS.");
  salvaCopia();
  stato = {codice, id: await impronta(codice), rev: 0, sporche: tutteLeChiavi(), ultima: 0, errore: ""};
  salvaStato(); avvisa();
  return sincronizza("collegamento");
}
/* Smette di sincronizzare questo dispositivo. I progressi restano qui e sul server. */
export function scollega() { stato = null; try { togli.call(ls, K_STATO); } catch (e) {} clearTimeout(timer); avvisa(); }
/* Cancella dal server i progressi di questo codice e scollega il dispositivo. */
export async function eliminaOnline() {
  if (!attivo()) return;
  await chiama({id: stato.id, elimina: true});
  scollega();
}

async function chiama(corpo, keepalive) {
  const testo = JSON.stringify(corpo);
  let r;
  try {
    r = await fetch(server().replace(/\/$/, "") + "/sinc", {method: "POST", headers: {"Content-Type": "application/json"}, body: testo, keepalive: !!keepalive && testo.length < 60000});
  } catch (e) { throw new Error("Senza Internet: salverò appena torna la connessione."); }
  let j = null; try { j = await r.json(); } catch (e) {}
  if (!r.ok) throw new Error(j && j.errore ? "Il server dice: " + j.errore + "." : "Il server non risponde bene (errore " + r.status + ").");
  return j;
}

/* Manda le modifiche in sospeso e riceve quelle degli altri dispositivi. */
export function sincronizza(motivo) {
  if (!attivo() || !disponibile()) return Promise.resolve(false);
  if (inCorso) { ancora = true; return inCorso; }
  clearTimeout(timer);
  inCorso = (async () => {
    const s = stato;
    const voci = s.sporche.slice(0, 300).map((k) => { let v = null; try { v = leggi.call(ls, k); } catch (e) {} return [k, v, tempi[k] || 1]; });
    try {
      const j = await chiama({id: s.id, dopo: s.rev || 0, voci}, motivo === "uscita");
      if (stato !== s) return false;                                     // scollegato nel frattempo
      const mandate = new Map(voci.map(([k, , t]) => [k, t]));
      s.sporche = s.sporche.filter((k) => !mandate.has(k) || (tempi[k] || 1) !== mandate.get(k));
      const cambiate = [];
      for (const [k, v, t] of j.voci || []) {
        if (!nostra(k) || !(t > (tempi[k] || 0))) continue;             // qui c'è già una versione uguale o più recente
        const ora = leggi.call(ls, k);
        try { if (v === null) togli.call(ls, k); else scrivi.call(ls, k, v); } catch (e) { continue; }
        tempi[k] = t;
        s.sporche = s.sporche.filter((x) => x !== k);
        if (ora !== v) cambiate.push(k);
      }
      s.rev = j.rev; s.ultima = Date.now(); s.errore = ""; ritenta = 0;
      salvaTempi(); salvaStato();
      if (cambiate.length && suCambio) suCambio(cambiate, motivo);
      if (s.sporche.length) ancora = true;
      return true;
    } catch (e) {
      if (stato === s) { s.errore = e.message; salvaStato(); }
      ritenta = Math.min((ritenta || 15_000) * 2, 10 * 60_000);
      clearTimeout(timer); timer = setTimeout(() => sincronizza("nuovo tentativo"), ritenta);
      return false;
    } finally {
      inCorso = null; avvisa();
      if (ancora) { ancora = false; if (!ritenta) setTimeout(() => sincronizza("seguito"), 50); }
    }
  })();
  avvisa();
  return inCorso;
}

/* Da chiamare all'avvio. «cambio(chiavi, motivo)» viene chiamata quando arrivano progressi da un altro dispositivo. */
export function avviaSinc(cambio) {
  suCambio = cambio;
  if (!attivo() || !disponibile()) return;
  sincronizza("avvio");
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") { salvaTempi(); if (stato && stato.sporche.length) sincronizza("uscita"); }
    else sincronizza("ritorno");
  });
  window.addEventListener("pagehide", salvaTempi);
  window.addEventListener("online", () => sincronizza("ritorno"));
  setInterval(() => { if (document.visibilityState === "visible") sincronizza("controllo"); }, OGNI);
}
