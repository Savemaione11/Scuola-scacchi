/* Salvataggio e trasferimento dei progressi fra dispositivi, senza server:
   - un file .json da scaricare o condividere (WhatsApp, mail, Drive...);
   - un codice compatto (anche dentro un link) da incollare sull'altro dispositivo.
   Si copiano tutte le chiavi dell'archivio locale delle aree dell'app. */
const AREE = ["scuola.", "allenamento.", "aperture.", "gioca.", "biblioteca.", "profilo.", "suoni.", "oggi."];
const ESCLUSE = new Set(["profilo.copiaPrecedente", "gioca.online", "gioca.analisiParziale", "gioca.tablebase"]);   // gioca.online: codici delle partite online, validi solo su questo dispositivo; gioca.analisiParziale: analisi a metà di una partita; gioca.tablebase: copia locale delle risposte della tablebase (fino a qualche centinaio di KB, si riscarica da sola)
const COPIA = "profilo.copiaPrecedente";
export const ULTIMO = "profilo.ultimoSalvataggio";
const PREF = "SS1";            // codice compresso
const PREF_NUDO = "SS0";       // codice senza compressione (browser vecchi)

export const nostra = (k) => AREE.some((p) => k.startsWith(p)) && !ESCLUSE.has(k);

export function raccogli() {
  const dati = {};
  try {
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (nostra(k)) dati[k] = localStorage.getItem(k); }
  } catch (e) { /* archivio non disponibile */ }
  return { app: "scuola-scacchi", formato: 1, data: new Date().toISOString(), dati };
}

const segnaSalvato = () => { try { localStorage.setItem(ULTIMO, JSON.stringify(Date.now())); } catch (e) {} };
export const ultimoSalvataggio = () => { try { return JSON.parse(localStorage.getItem(ULTIMO)); } catch (e) { return null; } };

/* Riassunto leggibile di un salvataggio, per far capire cosa si sta per caricare. */
export function riassunto(b) {
  const j = (k, d) => { try { return b.dati[k] ? JSON.parse(b.dati[k]) : d; } catch (e) { return d; } };
  const pr = j("scuola.progress", { done: [] });
  const al = j("allenamento.profilo", null);
  const rep = j("aperture.repertorio", null);
  return {
    data: b.data ? new Date(b.data) : null,
    unita: (pr.done || []).length,
    esercizi: al && al.gen ? al.gen.n || 0 : 0,
    punteggio: al && al.gen && al.gen.n ? Math.round(al.gen.r) : null,
    partite: (j("gioca.partite", []) || []).length,
    aperture: rep && Array.isArray(rep.linee) ? rep.linee.length : 0,
    chiavi: Object.keys(b.dati).length,
  };
}

const nomeFile = () => `scuola-scacchi-progressi-${new Date().toISOString().slice(0, 10)}.json`;

export function scaricaFile() {
  const blob = new Blob([JSON.stringify(raccogli())], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = nomeFile();
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  segnaSalvato();
}

/* Condivisione del file (menu di sistema del telefono). Ritorna false se il browser non la permette. */
export async function condividiFile() {
  const f = new File([JSON.stringify(raccogli())], nomeFile(), { type: "application/json" });
  if (!navigator.canShare || !navigator.canShare({ files: [f] })) return false;
  try { await navigator.share({ files: [f], title: "Progressi Chess.o" }); segnaSalvato(); return true; }
  catch (e) { return e && e.name === "AbortError" ? "annullato" : false; }
}
export const puoCondividereFile = () => { try { return !!(navigator.canShare && navigator.canShare({ files: [new File(["{}"], "a.json", { type: "application/json" })] })); } catch (e) { return false; } };

/* ---- codice compatto ---- */
const b64u = (u8) => { let s = ""; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const daB64u = (s) => { const b = atob(s.replace(/-/g, "+").replace(/_/g, "/")); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
const trasforma = async (u8, flusso) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(flusso)).arrayBuffer());

export async function creaCodice() {
  const testo = new TextEncoder().encode(JSON.stringify(raccogli()));
  if (typeof CompressionStream === "undefined") return PREF_NUDO + b64u(testo);
  return PREF + b64u(await trasforma(testo, new CompressionStream("deflate-raw")));
}
export async function creaLink() {
  const c = await creaCodice();
  return `${location.origin}${location.pathname}#impostazioni/ricevi/${c}`;
}
export const segnaLinkCopiato = segnaSalvato;

/* Accetta il codice da solo, il link intero o un testo che li contiene. */
export async function leggiCodice(testo) {
  const m = String(testo || "").match(/SS[01][A-Za-z0-9_-]{20,}/);
  if (!m) throw new Error("Non trovo un codice valido nel testo incollato.");
  const c = m[0], corpo = daB64u(c.slice(3));
  let u8 = corpo;
  if (c.startsWith(PREF)) {
    if (typeof DecompressionStream === "undefined") throw new Error("Questo browser è troppo vecchio per leggere il codice: usa il file.");
    try { u8 = await trasforma(corpo, new DecompressionStream("deflate-raw")); }
    catch (e) { throw new Error("Il codice è incompleto: copialo di nuovo per intero."); }
  }
  let dati;
  try { dati = JSON.parse(new TextDecoder().decode(u8)); } catch (e) { throw new Error("Il codice è incompleto: copialo di nuovo per intero."); }
  return valida(dati);
}

export async function leggiFile(file) {
  if (file.size > 20e6) throw new Error("Il file è troppo grande per essere un salvataggio.");
  let b;
  try { b = JSON.parse(await file.text()); } catch (e) { throw new Error("Il file non è un salvataggio di Chess.o."); }
  return valida(b);
}

function valida(b) {
  if (!b || b.app !== "scuola-scacchi" || typeof b.dati !== "object" || !b.dati) throw new Error("Il file non è un salvataggio di Chess.o.");
  const pulito = {};
  for (const [k, v] of Object.entries(b.dati)) {
    if (!nostra(k) || typeof v !== "string") continue;
    try { JSON.parse(v); pulito[k] = v; } catch (e) { /* voce rovinata: si salta */ }
  }
  return { ...b, dati: pulito };
}

/* Sostituisce i progressi di questo dispositivo con quelli del salvataggio.
   Prima tiene una copia di quelli attuali, per poter tornare indietro. */
export function salvaCopia() {
  try { localStorage.setItem(COPIA, JSON.stringify(raccogli())); } catch (e) {}
}
export function carica(b) {
  const prima = raccogli();
  try {
    const togli = [];
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (nostra(k)) togli.push(k); }
    togli.forEach((k) => localStorage.removeItem(k));
    localStorage.setItem(COPIA, JSON.stringify(prima));
    for (const [k, v] of Object.entries(b.dati)) localStorage.setItem(k, v);
    return true;
  } catch (e) {
    /* spazio finito o archivio bloccato: si rimette tutto com'era */
    try { for (const [k, v] of Object.entries(prima.dati)) localStorage.setItem(k, v); } catch (x) {}
    return false;
  }
}

export const copiaPrecedente = () => { try { const c = JSON.parse(localStorage.getItem(COPIA)); return c && c.dati ? c : null; } catch (e) { return null; } };
export function annullaCaricamento() {
  const c = copiaPrecedente();
  if (!c) return false;
  const ok = carica(c);
  try { localStorage.removeItem(COPIA); } catch (e) {}
  return ok;
}
