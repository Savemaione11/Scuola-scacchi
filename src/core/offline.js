/* Uso senza Internet: registra il service worker (solo nel sito costruito), dice cosa è già
   salvato sul dispositivo e scarica il resto a richiesta. Il service worker è in src/sw/sw.js. */
const CACHE = "ss-file";
const attivo = () => import.meta.env.PROD && "serviceWorker" in navigator;

let installa = null;                       // evento «beforeinstallprompt» (Chrome, Edge, Android)
const ascoltatori = new Set();
export const suInstallabile = (fn) => { ascoltatori.add(fn); return () => ascoltatori.delete(fn); };
export const installabile = () => !!installa;
export const installata = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
export async function chiediInstallazione() {
  if (!installa) return false;
  installa.prompt();
  const { outcome } = await installa.userChoice.catch(() => ({}));
  installa = null; ascoltatori.forEach((f) => f());
  return outcome === "accepted";
}

export function avviaOffline(avvisa) {
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installa = e; ascoltatori.forEach((f) => f()); });
  if (!attivo()) return;
  const primo = !navigator.serviceWorker.controller;
  addEventListener("load", () => { navigator.serviceWorker.register("./sw.js").catch(() => {}); });
  /* è arrivata una versione nuova mentre la pagina era aperta */
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (primo) return;
    avvisa && avvisa("È pronta una versione nuova della Scuola.", "Aggiorna", () => location.reload());
  });
  addEventListener("offline", () => avvisa && avvisa("Sei senza Internet: lezioni, esercizi e motore funzionano lo stesso."));
}

/* Elenco dei file del sito, chiesto al service worker. */
async function elenco() {
  if (!attivo()) return null;
  const reg = await navigator.serviceWorker.getRegistration();
  const sw = reg && (reg.active || reg.waiting || reg.installing);
  if (!sw) return null;
  return new Promise((ok) => {
    const ch = new MessageChannel();
    const t = setTimeout(() => ok(null), 3000);
    ch.port1.onmessage = (e) => { clearTimeout(t); ok(e.data); };
    sw.postMessage({ tipo: "elenco" }, [ch.port2]);
  });
}

/* Cosa è disponibile senza rete: {pronto, nucleo:{fatti,tot}, extra:{fatti,tot,byte,mancanti}} */
export async function statoOffline() {
  if (!attivo()) return { supportato: "serviceWorker" in navigator, sviluppo: !import.meta.env.PROD };
  const e = await elenco();
  if (!e) return { supportato: true, inPreparazione: true };
  const c = await caches.open(CACHE);
  const base = (await navigator.serviceWorker.getRegistration()).scope;
  const ci = new Set((await c.keys()).map((r) => r.url.slice(base.length) || "index.html"));
  const nuc = new Set(e.nucleo);
  const extra = Object.keys(e.file).filter((r) => !nuc.has(r));
  const mancanti = extra.filter((r) => !ci.has(r));
  const nucleoFatti = e.nucleo.filter((r) => ci.has(r)).length;
  return {
    supportato: true, versione: e.versione,
    pronto: nucleoFatti === e.nucleo.length,
    nucleo: { fatti: nucleoFatti, tot: e.nucleo.length },
    extra: { fatti: extra.length - mancanti.length, tot: extra.length, mancanti, byte: mancanti.reduce((s, r) => s + e.file[r][1], 0) },
    base,
  };
}

/* Scarica i file non ancora salvati (puzzle, reti Maia...). Passano dal service worker, che li salva. */
export async function scaricaTutto(avanzamento) {
  const s = await statoOffline();
  if (!s.extra) return false;
  proteggiDati();
  const m = s.extra.mancanti; let fatti = 0;
  for (let i = 0; i < m.length; i += 4) {
    await Promise.all(m.slice(i, i + 4).map((r) => fetch(s.base + r).then((x) => x.blob()).catch(() => {})));
    fatti = Math.min(m.length, i + 4);
    avanzamento && avanzamento(fatti, m.length);
  }
  return true;
}

/* Chiede al browser di non cancellare da solo i dati del sito quando manca spazio. */
export async function proteggiDati() {
  try { if (navigator.storage && navigator.storage.persist && !(await navigator.storage.persisted())) return await navigator.storage.persist(); return true; }
  catch (e) { return false; }
}
export async function datiProtetti() {
  try { return navigator.storage && navigator.storage.persisted ? await navigator.storage.persisted() : null; } catch (e) { return null; }
}
