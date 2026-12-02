/* Ripasso visibile: che cosa torna oggi, che cosa hai sbagliato di recente, che cosa sta migliorando.
   Legge le stesse carte della ripetizione dilazionata (FSRS, vedi fsrs.js) di tutte le aree:
   puzzle «p:», errori delle partite «e:», lezioni «u:», finali teorici e aperture dei preferiti. Niente di nuovo da salvare. */
import { Chess } from 'chess.js';
import { leggiCarte, leggiProfilo, archivio } from './archivio.js';
import { TEMI } from './profilo.js';
import { categoria } from './categorie.js';
import { mini } from './finali.js';
import { trova as trovaFinale } from './finali-dati.js';
import { erroriDaRipassare } from '../gioca/api.js';
import { TUTTE } from '../scuola/curriculum.js';
import * as R from '../aperture/repertorio.js';
import { store } from '../../core/store.js';
import { it } from '../../core/notation.js';

const GIORNO = 86400000;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LARGHI = new Set(['advantage', 'crushing', 'equality', 'middlegame', 'endgame', 'short', 'long', 'veryLong', 'master', 'superGM', 'opening']);
const mezzanotte = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
/* quanti giorni di calendario mancano alla scadenza (0 = oggi o già scaduta) */
const traGiorni = (scad, adesso) => Math.max(0, Math.round((mezzanotte(scad) - mezzanotte(adesso)) / GIORNO));
const quando = g => (g <= 0 ? 'torna oggi' : g === 1 ? 'torna domani' : `torna tra ${g} giorni`);
const volte = n => (n === 1 ? 'sbagliato una volta' : `sbagliato ${n} volte`);
/* l'ultima risposta era sbagliata: dopo un errore FSRS rimette la carta a un giorno */
const ultimaSbagliata = c => c.err > 0 && c.scad - c.ultima <= 1.2 * GIORNO;

function temaPuzzle(pz) {
  const ts = (pz?.temi || []).filter(t => TEMI[t]);
  return ts.find(t => !LARGHI.has(t)) || ts[0] || null;
}
/* la posizione che vede chi risolve: nei puzzle Lichess la prima mossa è dell'avversario */
function fenPuzzle(pz) {
  if (!pz || pz.subito) return pz?.fen;
  try { const g = new Chess(pz.fen); const m = pz.mosse[0]; g.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] }); return g.fen(); } catch (e) { return pz.fen; }
}

/** Tutto quello che è nella ripetizione dilazionata, come elenco uniforme di voci. */
export function vociRipasso() {
  const carte = leggiCarte(), out = [];
  let errori = [];
  try { errori = erroriDaRipassare(); } catch (e) { errori = []; }
  const errPer = new Map(errori.map(e => [e.id, e]));
  for (const [k, c] of Object.entries(carte)) {
    if (!c || typeof c.scad !== 'number') continue;
    if (k.startsWith('p:') && c.pz) {
      const t = temaPuzzle(c.pz);
      out.push({ k, tipo: 'Puzzle', nome: t ? TEMI[t] : 'Puzzle', tema: t, fen: fenPuzzle(c.pz), c, href: '#allenamento/ripasso/puzzle' });
    } else if (k.startsWith('e:')) {
      const e = errPer.get(k.slice(2)); if (!e) continue;
      out.push({ k, tipo: 'In partita', nome: `Contro ${e.partita.avversario}, mossa ${e.mossa}`, nota: `Avevi giocato ${it(e.sanGiocata)}`, fen: e.fen, c, href: '#allenamento/errori/' + encodeURIComponent(e.id) });
    } else if (k.startsWith('u:')) {
      const u = TUTTE.find(x => x.id === k.slice(2)); if (!u) continue;
      out.push({ k, tipo: 'Lezione', nome: u.nome, c, href: '#scuola/' + u.id });
    }
  }
  for (const [id, s] of Object.entries(archivio.get('finali', {}))) {
    const f = trovaFinale(id); if (!f || !s || !s.carta) continue;
    out.push({ k: 'f:' + id, tipo: 'Finale', nome: f.titolo, fen: f.fen, c: s.carta, href: '#allenamento/finali/' + id });
  }
  try {
    const rep = R.leggi(), cs = store.get('aperture.carte', {});
    for (const x of R.carte(rep)) {
      const c = cs[x.chiave]; if (!c || typeof c.scad !== 'number') continue;
      const l = rep.linee.find(l => x.linee.includes(l.id));
      out.push({ k: 'a:' + x.chiave, tipo: 'Apertura', nome: l?.nome || 'Linea dei preferiti', c, href: '#aperture/ripasso' });
    }
  } catch (e) { /* preferiti illeggibili: si va avanti senza */ }
  return out;
}

/** Il quadro del ripasso: oggi, prossimi giorni, sbagliati di recente, in miglioramento. */
export function quadroRipasso(adesso = Date.now()) {
  const voci = vociRipasso();
  const oggi = voci.filter(v => v.c.scad <= adesso).sort((a, b) => b.c.err - a.c.err || a.c.scad - b.c.scad);
  const giorni = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(mezzanotte(adesso) + (i + 1) * GIORNO + GIORNO / 2);
    return { d, n: voci.filter(v => v.c.scad > adesso && traGiorni(v.c.scad, adesso) === i + 1).length };
  });
  const sbagliati = voci.filter(v => ultimaSbagliata(v.c) && adesso - v.c.ultima < 30 * GIORNO).sort((a, b) => b.c.ultima - a.c.ultima);
  /* migliora: ciò che sbagliavi e ora ricordi (intervallo di almeno 4 giorni dopo l'ultima risposta giusta) */
  const ripresi = voci.filter(v => v.c.err > 0 && !ultimaSbagliata(v.c) && v.c.scad - v.c.ultima >= 4 * GIORNO).sort((a, b) => b.c.ultima - a.c.ultima);
  /* e i temi dei puzzle che vanno meglio negli ultimi tentativi rispetto ai precedenti */
  const p = leggiProfilo(), temi = [];
  for (const [t, v] of Object.entries(p.temi || {})) {
    const u = v.ult || []; if (!TEMI[t] || u.length < 8) continue;
    const dopo = u.slice(-5), prima = u.slice(0, -5).slice(-5);
    const a = prima.reduce((s, x) => s + x, 0) / prima.length, b = dopo.reduce((s, x) => s + x, 0) / dopo.length;
    if (b - a >= 0.2) temi.push({ tema: t, nome: TEMI[t], prima: Math.round(a * prima.length), np: prima.length, dopo: Math.round(b * 5), salto: b - a });
  }
  temi.sort((x, y) => y.salto - x.salto);
  const consolidati = voci.filter(v => v.c.scad - v.c.ultima >= 21 * GIORNO).length;
  return { voci, oggi, giorni, sbagliati, ripresi, temi, consolidati };
}

/* Più carte con lo stesso nome (due puzzle di doppio attacco) diventano una riga sola. */
function raggruppa(voci) {
  const m = new Map();
  for (const v of voci) {
    const k = v.tipo + '|' + v.nome, x = m.get(k);
    if (!x) m.set(k, { ...v, n: 1, err: v.c.err, scad: v.c.scad });
    else { x.n++; x.err += v.c.err; x.scad = Math.min(x.scad, v.c.scad); }
  }
  return [...m.values()];
}

/* ---------- la pagina ---------- */
export function paginaRipasso(main, conta) {
  const q = quadroRipasso(), cat = categoria('ripasso'), adesso = Date.now();
  const c = conta;
  /* righe per area: prima quelle con qualcosa da fare, le vuote in una riga sola */
  const lezioni = q.oggi.filter(v => v.tipo === 'Lezione');
  const AREE = [
    ['Errori delle tue partite', c.errori, '#allenamento/errori', 'Le posizioni che hai sbagliato giocando'],
    ['Puzzle sbagliati', c.puzzle, '#allenamento/ripasso/puzzle', 'Li rigiochi uno dopo l’altro'],
    ['Finali teorici', c.finali, '#allenamento/finali', 'Tornano i finali fatti qualche giorno fa'],
    ['Aperture nei preferiti', c.aperture, '#aperture/ripasso', 'Rigiochi le tue linee mossa per mossa'],
    ['Lezioni della Scuola', c.unita, lezioni.length ? lezioni[0].href : '#scuola', lezioni.length ? lezioni.map(v => v.nome).join(', ') : 'Le lezioni da ripassare sono segnate nel percorso'],
  ];
  const piene = AREE.filter(a => a[1]), vuote = AREE.filter(a => !a[1]);
  const riga = ([nome, n, href, testo]) => `<a class="al-rip" href="${href}"><span class="e" aria-hidden="true"></span><span><b>${nome}</b><small>${esc(testo)}</small></span><span class="n">${n}</span><i class="vai">›</i></a>`;
  const card = v => `<a class="rp-pos" href="${v.href}">${v.fen ? mini(v.fen, v.fen.split(' ')[1]) : ''}<span><small>${esc(v.tipo)}</small><b>${esc(v.nome)}</b><em>${v.c.err ? volte(v.c.err) : 'da ricordare'}</em></span></a>`;
  const conPosizione = q.oggi.filter(v => v.fen).slice(0, 6);
  const max = Math.max(1, ...q.giorni.map(g => g.n));
  const voce = (v, testo) => `<li><a href="${v.href}"><span class="tx"><b>${esc(v.nome)}</b><span>${esc(v.n > 1 ? `${v.n} ${v.tipo === 'Puzzle' ? 'puzzle' : 'esercizi'}` : v.tipo)}${v.nota && v.n === 1 ? ' · ' + esc(v.nota) : ''}</span></span><span class="rp-q">${esc(testo)}</span></a></li>`;
  const sbagliati = raggruppa(q.sbagliati);
  const nomiTemi = new Set(q.temi.slice(0, 3).map(t => t.nome));
  const ripresi = raggruppa(q.ripresi).filter(v => !nomiTemi.has(v.nome));
  main.innerHTML = `<section class="al-wrap al-sez rp" style="--c:${cat.colore}">
    <div class="al-hero"><h1>${esc(cat.nome)}</h1>
      <div class="al-numeri"><div><b>${c.tot}</b><span>da ripassare oggi</span></div><div><b>${sbagliati.reduce((s, v) => s + v.n, 0)}</b><span>sbagliati di recente</span></div><div><b>${q.consolidati}</b><span>ormai li sai</span></div></div></div>

    <section class="rp-sez" aria-labelledby="rpOggi"><h2 id="rpOggi">Torna oggi</h2>
      ${piene.length ? `<div class="al-rips">${piene.map(riga).join('')}</div>` : `<p class="rp-vuoto">${q.voci.length ? 'Per oggi niente da ripassare. Le prossime scadenze sono qui sotto.' : 'Ancora niente da ripassare: gli esercizi sbagliati e le lezioni finite tornano qui al momento giusto.'}</p>`}
      ${conPosizione.length ? `<div class="rp-pos-g">${conPosizione.map(card).join('')}</div>` : ''}
      ${vuote.length && piene.length ? `<p class="rp-nota">Niente in scadenza: ${vuote.map(a => a[0].toLowerCase()).join(', ')}.</p>` : ''}
    </section>

    <section class="rp-sez rp-box" aria-labelledby="rpSett"><h2 id="rpSett">I prossimi sette giorni</h2>
      <ol class="rp-sett">${q.giorni.map(g => `<li title="${g.n} da ripassare"><b>${g.n || ''}</b><i style="--h:${g.n ? Math.max(8, Math.round(g.n / max * 100)) : 0}%"></i><span>${g.d.toLocaleDateString('it-IT', { weekday: 'short' }).replace('.', '')}</span></li>`).join('')}</ol>
      <p class="rp-nota">${q.voci.length ? `In tutto ${q.voci.length} ${q.voci.length === 1 ? 'cosa' : 'cose'} nel ripasso: ognuna torna quando stai per dimenticarla.` : 'Qui vedrai quando tornano gli esercizi sbagliati e le lezioni fatte.'}</p>
    </section>

    <div class="rp-due">
      <section class="rp-sez rp-box" aria-labelledby="rpSb"><h2 id="rpSb">Sbagliati di recente</h2>
        ${sbagliati.length ? `<ol class="rp-lista">${sbagliati.slice(0, 6).map(v => voce(v, `${volte(v.err)}, ${quando(traGiorni(v.scad, adesso))}`)).join('')}</ol>`
          : '<p class="rp-vuoto">Nessun errore nell’ultimo mese. Quando sbagli un esercizio lo trovi qui, con il giorno in cui torna.</p>'}
      </section>
      <section class="rp-sez rp-box" aria-labelledby="rpMi"><h2 id="rpMi">Sta migliorando</h2>
        ${q.temi.length || ripresi.length ? `<ol class="rp-lista">
          ${q.temi.slice(0, 3).map(t => `<li><a href="#allenamento/tema/${encodeURIComponent(t.tema)}"><span class="tx"><b>${esc(t.nome)}</b><span>Puzzle: da ${t.prima} su ${t.np} a ${t.dopo} su 5 giusti</span></span><span class="rp-q rp-su">in crescita</span></a></li>`).join('')}
          ${ripresi.slice(0, Math.max(0, 6 - Math.min(3, q.temi.length))).map(v => { const g = traGiorni(v.scad, adesso); return voce(v, g > 0 ? `lo sbagliavi, ora ${quando(g)}` : 'lo sbagliavi, poi l’hai rifatto bene'); }).join('')}
        </ol>` : '<p class="rp-vuoto">Servono qualche giorno di esercizi: quando un errore smette di tornare, o un tema va meglio di prima, lo vedi qui.</p>'}
      </section>
    </div>

    <details class="info"><summary>Perché ripassare</summary><div>
      <p>Quello che si impara si dimentica in fretta, se non lo si rivede. Il ripasso lo riporta davanti <b>proprio quando stai per dimenticarlo</b>: la prima volta dopo pochi giorni, poi dopo settimane, poi dopo mesi.</p>
      <p>Bastano pochi minuti al giorno. Se sbagli, l’esercizio torna presto; se lo sai bene, si allontana.</p></div></details>
  </section>`;
}
