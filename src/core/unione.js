/* Unione dei progressi quando due dispositivi hanno cambiato la stessa voce prima di sincronizzarsi
   (per esempio una partita giocata sul telefono senza rete e una lezione fatta sul PC).
   Per le voci che sono elenchi o raccolte si tengono le cose di tutti e due; per le altre
   (impostazioni, livelli…) resta la regola di sempre: vince la modifica più recente.
   unisci(chiave, locale, remoto) riceve i due testi JSON e restituisce il testo unito, oppure null
   se quella voce non si unisce. Un'unione non sa delle cancellazioni: una cosa tolta su un dispositivo
   mentre l'altro era senza rete può ricomparire. */

const leggi = (t) => { try { return JSON.parse(t); } catch (e) { return undefined; } };
const oggetto = (x) => !!x && typeof x === "object" && !Array.isArray(x);

/* elenco di cose con un id (le partite): prima quelle di qui, poi quelle che c'erano solo dall'altra parte */
function perId(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b)) return undefined;
  const id = (x) => (x && x.id != null ? "id:" + x.id : "js:" + JSON.stringify(x));
  const visti = new Set(a.map(id));
  return [...a, ...b.filter((x) => !visti.has(id(x)))];
}
/* elenco semplice (giorni, lezioni fatte): unione senza doppioni, nell'ordine di qui */
function insieme(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b)) return undefined;
  const s = new Set(a.map((x) => JSON.stringify(x)));
  return [...a, ...b.filter((x) => !s.has(JSON.stringify(x)))];
}
/* raccolta per chiave: si tengono tutte; se una chiave c'è da tutte e due le parti decide «scegli» (di base: qui) */
function perChiave(a, b, scegli = (x) => x) {
  if (!oggetto(a) || !oggetto(b)) return undefined;
  const o = { ...b };
  for (const [k, v] of Object.entries(a)) o[k] = k in b ? scegli(v, b[k]) : v;
  return o;
}
/* carte del ripasso: vale quella ripassata per ultima */
const cartaRecente = (x, y) => (oggetto(x) && oggetto(y) && (y.ultima || 0) > (x.ultima || 0) ? y : x);
/* elenco o raccolta, secondo com'è fatta la voce */
const mista = (a, b) => (Array.isArray(a) ? insieme(a, b) : perChiave(a, b));

const REGOLE = {
  "gioca.partite": perId,
  "gioca.revisioni": (a, b) => perChiave(a, b),
  "scuola.progress": (a, b) => {
    if (!oggetto(a) || !oggetto(b)) return undefined;
    return { ...b, ...a, done: insieme(a.done || [], b.done || []), reviews: perChiave(a.reviews || {}, b.reviews || {}) };
  },
  "scuola.giorni": insieme,
  "scuola.traguardi": mista,
  "scuola.verifiche": (a, b) => perChiave(a, b),
  "allenamento.carte": (a, b) => perChiave(a, b, cartaRecente),
  "aperture.carte": (a, b) => perChiave(a, b, cartaRecente),
  "aperture.repertorio": mista,
  "biblioteca.indovina": (a, b) => perChiave(a, b),
};

export function unisci(chiave, locale, remoto) {
  const r = REGOLE[chiave];
  if (!r || locale == null || remoto == null) return null;
  const a = leggi(locale), b = leggi(remoto);
  if (a === undefined || b === undefined) return null;
  const u = r(a, b);
  return u === undefined ? null : JSON.stringify(u);
}
