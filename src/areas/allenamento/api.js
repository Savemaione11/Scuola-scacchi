/* Punto d'ingresso per le altre aree. La Scuola chiama registraUnita a fine unità. */
import { registra, TEMI } from './profilo.js';
import { ripassa } from './fsrs.js';
import { leggiProfilo, salvaProfilo, leggiCarte, salvaCarte } from './archivio.js';

/* esito: 0..1 = quota di risposte giuste al primo tentativo nella verifica finale dell'unità.
   `livello` = punteggio tipico dell'unità (di default 1000). Restituisce la data (ms) del prossimo ripasso. */
export function registraUnita(idUnita, temi, esito, livello = 1000) {
  const p = leggiProfilo();
  registra(p, { temi: temi.filter(t => TEMI[t]), rating: livello, esito: esito >= 0.8 ? 1 : esito >= 0.5 ? 0.5 : 0 });
  salvaProfilo(p);
  const carte = leggiCarte();
  const voto = esito >= 0.95 ? 4 : esito >= 0.8 ? 3 : esito >= 0.5 ? 2 : 1;
  carte['u:' + idUnita] = ripassa(carte['u:' + idUnita] || null, voto);
  salvaCarte(carte);
  return carte['u:' + idUnita].scad;
}

/* Ripasso dilazionato per le altre aree (per esempio il repertorio delle aperture).
   Una carta nuova è null. `esito(carta, ok, ora)` restituisce la carta aggiornata {s, d, ultima, scad, rip, err}
   con la scadenza `scad` in millisecondi. Voto opzionale 1..4 al posto di ok (1 errore, 2 difficile, 3 bene, 4 facile). */
import { inScadenza } from './fsrs.js';
export const nuova = () => null;
export const esito = (carta, ok, ora = Date.now(), voto) => ripassa(carta || null, voto || (ok ? 3 : 1), ora);
export const scaduta = (carta, ora = Date.now()) => !carta || inScadenza(carta, ora);

/* Proposta di allenamento per una sessione di `minuti` minuti: elenco di blocchi
   {tipo, min, titolo, nota, href}. Prima il ripasso (al massimo il 30% del tempo), poi i puzzle sui temi
   più deboli, oppure puzzle adattivi se il profilo è ancora vuoto. Se manca il test d'ingresso, parte da quello. */
import { debolezze } from './profilo.js';
import { ripassiScaduti } from './selezione.js';
import { archivio } from './archivio.js';
import { erroriDovuti } from './errori.js';
import { temiDeboli } from '../gioca/api.js';

/* il test d'ingresso è già stato fatto? (per il «primo passo» della pagina Oggi) */
export const testFatto = () => !!archivio.get('ingresso', null);

export function proponi(minuti) {
  const blocchi = []; let resto = Math.max(5, Math.round(minuti));
  const p = leggiProfilo(), carte = leggiCarte();
  if (!archivio.get('ingresso', null) && resto >= 10) {
    blocchi.push({ tipo: 'ingresso', min: 10, titolo: 'Test d’ingresso', nota: '12 puzzle per trovare il tuo livello', href: '#allenamento/ingresso' });
    resto -= 10;
  }
  const puzzleDovuti = ripassiScaduti(carte).length;
  const unitaDovute = Object.entries(carte).filter(([k, c]) => k.startsWith('u:') && c.scad <= Date.now()).length;
  if (puzzleDovuti && resto >= 3) {
    const min = Math.max(3, Math.min(Math.round(resto * 0.3), Math.ceil(puzzleDovuti * 0.75)));
    blocchi.push({ tipo: 'ripasso', min, titolo: 'Ripasso', nota: `${puzzleDovuti} ${puzzleDovuti === 1 ? 'posizione torna' : 'posizioni tornano'} oggi${unitaDovute ? `, più ${unitaDovute} ${unitaDovute === 1 ? 'lezione' : 'lezioni'} da rivedere` : ''}`, href: '#allenamento/ripasso' });
    resto -= min;
  }
  // le posizioni sbagliate nelle proprie partite: l'allenamento più mirato
  let errori = 0;
  try { errori = erroriDovuti().dovuti.length; } catch (e) { errori = 0; }
  if (errori && resto >= 3) {
    const min = Math.min(resto, Math.max(3, Math.min(10, Math.round(resto * 0.25), Math.ceil(Math.min(errori, 10) * 1.2))));
    blocchi.push({ tipo: 'errori', min, titolo: 'I tuoi errori', nota: `${errori} ${errori === 1 ? 'posizione' : 'posizioni'} dalle tue partite: trova la mossa che ti era sfuggita`, href: '#allenamento/errori/via' });
    resto -= min;
  }
  if (resto >= 3) {
    // prima i temi che sbagli in partita (se hanno puzzle), poi quelli deboli nei puzzle
    let daPartite = [];
    try { daPartite = temiDeboli(3).filter(x => x.n >= 2 && x.puzzle && TEMI[x.puzzle]); } catch (e) { daPartite = []; }
    const deboli = [
      ...daPartite.slice(0, 1).map(x => ({ tema: x.puzzle, nome: TEMI[x.puzzle], nota: `Nelle tue partite: ${x.nome.toLowerCase()} ${x.n} volte` })),
      ...debolezze(p).filter(x => x.n >= 3 && x.dist > 40).map(x => ({ ...x, nota: `È sotto il tuo livello di ${Math.round(x.dist)} punti` })),
    ].filter((x, i, l) => l.findIndex(y => y.tema === x.tema) === i).slice(0, resto >= 25 ? 2 : 1);
    if (deboli.length) {
      const min = Math.floor(resto / deboli.length);
      deboli.forEach(x => blocchi.push({ tipo: 'puzzle', min, titolo: `Puzzle: ${x.nome}`, nota: x.nota, href: `#allenamento/tema/${encodeURIComponent(x.tema)}` }));
    } else {
      blocchi.push({ tipo: 'puzzle', min: resto, titolo: 'Puzzle su misura', nota: 'Scelti sui temi che hai provato meno', href: '#allenamento/allenati' });
    }
  }
  return blocchi;
}

/* Puzzle del giorno: lo stesso della Home (una posizione verificata della Biblioteca, uguale per tutto il giorno),
   con lo stesso segno di «fatto» (chiave scuola.puzzleGiorno). Restituisce { pz, nome, data, fatto, href } o null. */
import { store } from '../../core/store.js';
/* giorno locale (non UTC): il puzzle cambia a mezzanotte dell'ora di chi gioca, non all'una di notte */
export const oggi = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const h32 = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return (h ^ (h >>> 16)) >>> 0; };
let posGiorno = null;
export async function puzzleDelGiorno() {
  if (!posGiorno) posGiorno = fetch((import.meta.env?.BASE_URL || '/') + 'dati/biblioteca/posizioni.json').then(r => r.ok ? r.json() : []).catch(() => []);
  const lista = (await posGiorno).filter(p => p.soluzione && p.soluzione.split(' ').length === 1);
  if (!lista.length) { posGiorno = null; return null; }
  const giorno = oggi(), f0 = store.get('scuola.puzzleGiorno', null);
  const f = f0 && f0.giorno === giorno && f0.id ? f0 : null;
  /* Il puzzle già giocato oggi resta quello, anche se nel frattempo la Biblioteca cambia.
     Altrimenti si sceglie la posizione col punteggio più basso per (giorno, id): aggiungere o togliere
     una posizione non cambia il puzzle del giorno, a meno che non sia proprio quella scelta. */
  const x = (f && lista.find(p => 'pos-' + p.id === f.id))
    || lista.reduce((a, p) => (h32(giorno + '|' + p.id) < h32(giorno + '|' + a.id) ? p : a));
  const pz = { id: 'pos-' + x.id, fen: x.fen, mosse: x.soluzione.split(' '), r: [600, 900, 1100, 1350, 1650, 1950, 2250][x.livello] ?? 1350, temi: [x.tema],
    subito: true, titolo: x.titolo, spiegazione: x.spiegazione, giuste: x.mosse_giuste };
  return { pz, nome: x.titolo || 'Trova la mossa', data: giorno, fatto: f && f.id === pz.id ? f : null, href: '#allenamento/giorno' };
}

/* Per il piano personale di Oggi e per la pagina del ripasso: profilo, carte e temi deboli. */
export { leggiProfilo, leggiCarte } from './archivio.js';
export { debolezze, TEMI } from './profilo.js';
