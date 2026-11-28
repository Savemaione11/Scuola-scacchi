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
    blocchi.push({ tipo: 'ripasso', min, titolo: 'Ripasso', nota: `${puzzleDovuti} ${puzzleDovuti === 1 ? 'posizione torna' : 'posizioni tornano'} oggi${unitaDovute ? `, più ${unitaDovute} ${unitaDovute === 1 ? 'unità' : 'unità'} da rivedere` : ''}`, href: '#allenamento/ripasso' });
    resto -= min;
  }
  if (resto >= 3) {
    const deboli = debolezze(p).filter(x => x.n >= 3 && x.dist > 40).slice(0, resto >= 25 ? 2 : 1);
    if (deboli.length) {
      const min = Math.floor(resto / deboli.length);
      deboli.forEach(x => blocchi.push({ tipo: 'puzzle', min, titolo: `Puzzle: ${x.nome}`, nota: `È sotto il tuo livello di ${Math.round(x.dist)} punti`, href: `#allenamento/tema/${encodeURIComponent(x.tema)}` }));
    } else {
      blocchi.push({ tipo: 'puzzle', min: resto, titolo: 'Puzzle su misura', nota: 'Scelti sui temi che hai provato meno', href: '#allenamento/allenati' });
    }
  }
  return blocchi;
}

/* Puzzle del giorno: uguale per tutto il giorno, scelto vicino al livello del giocatore.
   Restituisce { pz, tema, nome, data, fatto } oppure null se i puzzle non ci sono. */
import { caricaIndice, caricaTema } from './puzzle.js';
import { TEMI_TEST } from './ingresso.js';
export const oggi = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
export async function puzzleDelGiorno() {
  const data = oggi(), h = hash(data);
  const indice = await caricaIndice();
  const temi = TEMI_TEST.filter(t => indice[t]);
  if (!temi.length) return null;
  const tema = temi[h % temi.length];
  const elenco = await caricaTema(tema);
  if (!elenco.length) return null;
  const r = leggiProfilo().gen.r;
  let vicini = elenco.filter(p => p.r >= r - 200 && p.r <= r + 120);
  if (vicini.length < 5) vicini = elenco;
  const pz = vicini[(h >>> 8) % vicini.length];
  const g = archivio.get('giorno', null);
  return { pz, tema, nome: TEMI[tema] || tema, data, fatto: g && g.data === data ? g : null, href: '#allenamento/giorno' };
}
