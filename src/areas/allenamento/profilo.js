/* Profilo del giocatore: un punteggio (stile Elo, stessa scala dei puzzle Lichess) per ogni tema,
   più il punteggio generale. Più si risolve in un tema, meno il punteggio si sposta. */

export const TEMI = {
  mateIn1: 'Matto in 1', mateIn2: 'Matto in 2', mateIn3: 'Matto in 3', mateIn4: 'Matto in 4', mateIn5: 'Matto in 5', backRankMate: 'Matto del corridoio',
  smotheredMate: 'Matto affogato', fork: 'Doppio attacco', pin: 'Inchiodatura', skewer: 'Infilata',
  discoveredAttack: 'Attacco di scoperta', hangingPiece: 'Pezzo indifeso', trappedPiece: 'Pezzo intrappolato',
  sacrifice: 'Sacrificio', deflection: 'Deviazione', attraction: 'Attrazione', interference: 'Interferenza',
  clearance: 'Sgombero', xRayAttack: 'Raggi X', zugzwang: 'Zugzwang', quietMove: 'Mossa tranquilla',
  advancedPawn: 'Pedone avanzato', promotion: 'Promozione', exposedKing: 'Re esposto',
  attackingF2F7: 'Attacco su f2/f7', capturingDefender: 'Eliminazione del difensore', defensiveMove: 'Difesa',
  cambioTorri: 'Cambiare le Torri', pianoCarlsbad: 'Piano Carlsbad', difesaPeggiore: 'Difesa difficile', calcoloMisto: 'Calcolo misto', endgame: 'Finali', pawnEndgame: 'Finali di pedoni', rookEndgame: 'Finali di torre',
  bishopEndgame: 'Finali di alfiere', knightEndgame: 'Finali di cavallo', queenEndgame: 'Finali di donna',
  middlegame: 'Mediogioco', opening: 'Apertura',
  teoriaMossa: 'Mossa di teoria', riconosciApertura: 'Che apertura è?', teoriaLinea: 'Gioca la linea', erroreApertura: 'Punisci l’errore', crushing: 'Vantaggio decisivo', advantage: 'Vantaggio',
  equality: 'Parità', intermezzo: 'Mossa intermedia', doubleCheck: 'Scacco doppio',
  anastasiaMate: 'Matto di Anastasia', arabianMate: 'Matto arabo', hookMate: 'Matto ad uncino', bodenMate: 'Matto di Boden',
  dovetailMate: 'Matto di Cozio', doubleBishopMate: 'Matto dei due Alfieri', enPassant: 'Presa al varco',
  underPromotion: 'Sottopromozione', kingsideAttack: 'Attacco sul lato di Re', queensideAttack: 'Attacco sul lato di Donna', long: 'Combinazioni lunghe', veryLong: 'Combinazioni molto lunghe',
  discoveredCheck: 'Scacco di scoperta',
  castling: 'Arrocco',
  pillsburysMate: 'Matto di Pillsbury',
  operaMate: "Matto dell'Opera",
  epauletteMate: 'Matto a spalline',
  cornerMate: "Matto nell'angolo",
  swallowstailMate: 'Coda di rondine',
  triangleMate: 'Matto a triangolo',
  morphysMate: 'Matto di Morphy',
  blindSwineMate: 'Maiali ciechi',
  killBoxMate: 'Matto a scatola',
  vukovicMate: 'Matto di Vuković',
  balestraMate: 'Matto a balestra',
  queenRookEndgame: 'Donna e Torre',
  short: 'Combinazioni brevi',
  master: 'Partite di maestri',
  superGM: 'Partite di campioni',
  finaliEssenziali: 'Finali essenziali',
};

export const vuoto = () => ({ gen: { r: 1000, n: 0 }, temi: {}, storia: [] });

const attesa = (r, rp) => 1 / (1 + Math.pow(10, (rp - r) / 400));
const fattoreK = n => Math.max(14, 60 / (1 + n / 4)); // all'inizio si muove molto, poi si assesta

function aggiorna(voce, rp, esito) {
  const k = fattoreK(voce.n);
  voce.r = Math.round((voce.r + k * (esito - attesa(voce.r, rp))) * 10) / 10;
  voce.n++;
  voce.ult = (voce.ult || []).concat(esito).slice(-10);
}

/* Registra un tentativo. `esito` 1 = risolto bene, 0 = errore, 0.5 = risolto con aiuto. */
export function registra(p, { temi, rating, esito }) {
  aggiorna(p.gen, rating, esito);
  for (const t of temi) {
    const v = p.temi[t] || (p.temi[t] = { r: p.gen.r, n: 0 });
    aggiorna(v, rating, esito);
  }
  p.storia.push([Date.now(), Math.round(p.gen.r)]);
  if (p.storia.length > 400) p.storia.splice(0, p.storia.length - 400);
  return p;
}

/* Sicurezza della stima di un tema, da 0 a 1. */
export const fiducia = v => (v ? Math.min(1, v.n / 12) : 0);

/* Temi ordinati dal più debole. Un tema è debole se il suo punteggio è sotto il generale
   e abbiamo abbastanza tentativi per crederci; i temi mai provati contano come "da scoprire". */
export function debolezze(p, soloTemi = Object.keys(TEMI)) {
  return soloTemi.map(t => {
    const v = p.temi[t];
    const dist = v ? p.gen.r - v.r : 0;
    const recenti = v && v.ult && v.ult.length ? v.ult.reduce((a, b) => a + b, 0) / v.ult.length : null;
    return { tema: t, nome: TEMI[t] || t, r: v ? Math.round(v.r) : null, n: v ? v.n : 0, dist, recenti, fiducia: fiducia(v) };
  }).sort((a, b) => (b.dist * (0.4 + 0.6 * b.fiducia)) - (a.dist * (0.4 + 0.6 * a.fiducia)));
}
