/* Salvataggio automatico dei progressi (facoltativo).
   I progressi restano nell'archivio del browser come sempre; in più, se l'utente lo attiva,
   ogni modifica viene copiata su un piccolo server gratuito (server/sinc-worker.js) e
   ripresa dagli altri dispositivi collegati con lo stesso codice. Niente account, niente password.

   Unione: per ogni chiave vince la modifica più recente. Per saperlo si annota l'ora di ogni
   scrittura nell'archivio (le chiavi «sinc.*» non fanno parte dei progressi e non si esportano). */
import {nostra, salvaCopia} from "./backup.js";
import {unisci} from "./unione.js";

/* Indirizzo del server. Vuoto = funzione non ancora disponibile.
   Per le prove si può impostare a mano: localStorage["sinc.server"] = "http://localhost:8787". */
const SERVER_PREDEFINITO = "https://scuola-scacchi-sinc.savemaione11.workers.dev";
const K_STATO = "sinc.stato", K_TEMPI = "sinc.tempi", K_ULTIMO = "sinc.ultimoCodice";
const MAX_INVIO = 2_500_000;   // byte per richiesta (il server ne accetta 4 MB)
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
export const info = () => stato ? {codice: stato.codice, ultima: stato.ultima || 0, errore: stato.errore || "", offline: !!stato.offline, inAttesa: (stato.sporche || []).length, inCorso: !!inCorso, troppoGrandi: stato.troppoGrandi || []} : null;
/* codice dell'ultimo collegamento spento: riaccendendo si riprende lo stesso, non uno nuovo */
export const ultimoCodice = () => { try { return leggi.call(ls, K_ULTIMO) || ""; } catch (e) { return ""; } };
/* «Salvato alle 15:20», «Salvato ieri alle 9:05», «Salvato il 30 novembre» */
export function quando(ms) {
  const d = new Date(ms), oggi = new Date(), ieri = new Date(Date.now() - 864e5);
  const ora = d.toLocaleTimeString("it-IT", {hour: "2-digit", minute: "2-digit"});
  if (d.toDateString() === oggi.toDateString()) return "alle " + ora;
  if (d.toDateString() === ieri.toDateString()) return "ieri alle " + ora;
  return "il " + d.toLocaleDateString("it-IT", {day: "numeric", month: "long"});
}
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
  const m = t.match(/#(?:PROFILO|IMPOSTAZIONI)\/SINC\/([A-Z0-9-]+)/);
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
  stato = {codice, id: await impronta(codice), rev: 0, sporche: tutteLeChiavi(), ultima: 0, errore: "", basi: {}};
  salvaStato(); avvisa();
  return sincronizza("attivazione");
}
/* Collega questo dispositivo a un codice esistente: i progressi si uniscono
   (per ogni voce vince la più recente). Prima si tiene una copia per poter tornare indietro. */
export async function collega(testo) {
  const codice = normalizza(testo);
  if (!codice) throw new Error("Il codice non è valido: sono 16 caratteri, per esempio ABCD-EFGH-JKMN-PQRS.");
  salvaCopia();
  stato = {codice, id: await impronta(codice), rev: 0, sporche: tutteLeChiavi(), ultima: 0, errore: "", basi: {}};
  salvaStato(); avvisa();
  return sincronizza("collegamento");
}
/* Smette di sincronizzare questo dispositivo. I progressi restano qui e sul server. */
export function scollega(dimentica) {
  try { if (stato && !dimentica) scrivi.call(ls, K_ULTIMO, stato.codice); else togli.call(ls, K_ULTIMO); togli.call(ls, K_STATO); } catch (e) {}
  stato = null; clearTimeout(timer); avvisa();
}
/* Riaccende con il codice di prima, se c'è; altrimenti ne crea uno nuovo. */
export function accendi() { const c = ultimoCodice(); return c ? collega(c) : attiva(); }
/* Cancella dal server i progressi di questo codice e scollega il dispositivo. */
export async function eliminaOnline() {
  if (!attivo()) return;
  await chiama({id: stato.id, elimina: true});
  scollega(true);
}

async function chiama(corpo, keepalive) {
  const testo = JSON.stringify(corpo);
  let r;
  try {
    r = await fetch(server().replace(/\/$/, "") + "/sinc", {method: "POST", headers: {"Content-Type": "application/json"}, body: testo, keepalive: !!keepalive && testo.length < 60000});
  } catch (e) { const x = new Error("Senza connessione: salvo appena torna."); x.offline = true; throw x; }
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
    /* a blocchi: al massimo 300 voci e 2,5 MB per volta, il resto parte subito dopo.
       Ogni voce porta la «base»: l'ora della versione del server da cui è partita la modifica. Se nel frattempo
       un altro dispositivo l'ha cambiata, il server non sovrascrive e rimanda la sua: qui le due si uniscono. */
    const basi = s.basi || (s.basi = {});
    const voci = []; let peso = 0;
    for (const k of s.sporche) {
      let v = null; try { v = leggi.call(ls, k); } catch (e) {}
      const p = (v ? v.length : 0) + k.length + 20;
      if (voci.length && (voci.length >= 300 || peso + p > MAX_INVIO)) break;
      voci.push(k in basi ? [k, v, tempi[k] || 1, basi[k]] : [k, v, tempi[k] || 1]); peso += p;
    }
    try {
      const j = await chiama({id: s.id, dopo: s.rev || 0, voci}, motivo === "uscita");
      if (stato !== s) return false;                                     // scollegato nel frattempo
      const mandate = new Map(voci.map(([k, , t]) => [k, t]));
      const daRimandare = new Set(), cambiate = [];
      for (const [k, v, t] of j.voci || []) {
        if (!nostra(k)) continue;
        if (mandate.get(k) === t) { basi[k] = t; continue; }             // è la nostra: il server l'ha presa
        const ora = leggi.call(ls, k);
        if (ora === v) { basi[k] = t; tempi[k] = Math.max(tempi[k] || 0, t); s.sporche = s.sporche.filter((x) => x !== k); continue; }
        if (s.sporche.includes(k)) {
          /* cambiata qui e là: se è un elenco si uniscono, altrimenti vince la più recente */
          basi[k] = t;
          const unito = unisci(k, ora, v);
          if (unito !== null) {
            if (unito !== ora) { try { scrivi.call(ls, k, unito); cambiate.push(k); } catch (e) { continue; } }
            tempi[k] = Math.max(Date.now(), t + 1); daRimandare.add(k); continue;
          }
          if ((tempi[k] || 0) > t) { daRimandare.add(k); continue; }    // la nostra è più recente: riparte sopra quella del server
        } else if (!(t > (tempi[k] || 0))) continue;                      // qui c'è già una versione più recente
        try { if (v === null) togli.call(ls, k); else scrivi.call(ls, k, v); } catch (e) { continue; }
        tempi[k] = t; basi[k] = t;
        s.sporche = s.sporche.filter((x) => x !== k);
        if (ora !== v) cambiate.push(k);
      }
      s.sporche = s.sporche.filter((k) => daRimandare.has(k) || !mandate.has(k) || (tempi[k] || 1) !== mandate.get(k));
      /* voci troppo grandi per il server: restano solo qui, e lo si dice in Impostazioni › Salvataggi */
      s.troppoGrandi = Array.isArray(j.scartate) ? j.scartate.filter((k) => nostra(k)) : [];
      s.rev = j.rev; s.ultima = Date.now(); s.errore = ""; s.offline = false; ritenta = 0;
      salvaTempi(); salvaStato();
      if (cambiate.length && suCambio) suCambio(cambiate, motivo);
      if (s.sporche.length) ancora = true;
      return true;
    } catch (e) {
      if (stato === s) { s.errore = e.message; s.offline = !!e.offline; salvaStato(); }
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
  if (!disponibile()) return;
  /* gli ascolti valgono anche se il salvataggio si accende più tardi: sincronizza() non fa nulla finché è spento */
  if (attivo()) sincronizza("avvio");
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") { salvaTempi(); if (stato && stato.sporche.length) sincronizza("uscita"); }
    else sincronizza("ritorno");
  });
  window.addEventListener("pagehide", salvaTempi);
  window.addEventListener("online", () => { ritenta = 0; sincronizza("ritorno"); });
  setInterval(() => { if (document.visibilityState === "visible") sincronizza("controllo"); }, OGNI);
}
