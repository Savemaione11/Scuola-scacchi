/* Le sezioni dell'allenamento, nell'ordine in cui un maestro le farebbe studiare:
   prima le abilità di base (tattica, matti), poi le tre fasi della partita, poi il calcolo.
   Ogni sezione ha un'emoji, un colore e i temi dei puzzle che le appartengono. */

export const CATEGORIE = [
  { id: 'aperture', emoji: '📖', nome: 'Aperture', colore: '#46bfa5', fase: 'apertura',
    breve: 'Teoria, linee da giocare, trappole',
    temi: [
      ['Conoscere la teoria', ['teoriaMossa', 'riconosciApertura', 'teoriaLinea']],
      ['Errori e trappole', ['erroreApertura']],
    ] },
  { id: 'tattica', emoji: '⚔️', nome: 'Tattica', colore: '#ec6b57', fase: 'base',
    breve: 'Doppi attacchi, inchiodature, colpi',
    temi: [
      ['I colpi di base', ['hangingPiece', 'fork', 'pin', 'skewer', 'discoveredAttack', 'discoveredCheck', 'doubleCheck', 'trappedPiece']],
      ['Le combinazioni', ['capturingDefender', 'deflection', 'attraction', 'intermezzo', 'sacrifice', 'clearance', 'interference', 'xRayAttack']],
      ['Mosse speciali', ['castling', 'enPassant', 'underPromotion']],
    ] },
  { id: 'matti', emoji: '👑', nome: 'Matti', colore: '#e9b04a', fase: 'base',
    breve: 'Dal matto in una al matto in cinque',
    temi: [
      ['Quante mosse', ['mateIn1', 'mateIn2', 'mateIn3', 'mateIn4', 'mateIn5']],
      ['Schemi da riconoscere', ['backRankMate', 'smotheredMate', 'anastasiaMate', 'arabianMate', 'hookMate', 'bodenMate', 'dovetailMate', 'doubleBishopMate', 'attackingF2F7', 'exposedKing']],
      ['Altri matti con un nome', ['operaMate', 'morphysMate', 'pillsburysMate', 'cornerMate', 'epauletteMate', 'swallowstailMate', 'triangleMate', 'killBoxMate', 'blindSwineMate', 'vukovicMate', 'balestraMate']],
    ] },
  { id: 'strategia', emoji: '🧭', nome: 'Mediogioco', colore: '#c79ae0', fase: 'mediogioco',
    breve: 'Mosse tranquille, piani e difesa',
    temi: [
      ['Pensare la posizione', ['middlegame', 'quietMove', 'defensiveMove', 'zugzwang']],
      ['Attaccare', ['kingsideAttack', 'queensideAttack']],
      ['Vantaggio e risorse', ['advantage', 'crushing', 'equality']],
      ['Decidere il piano', ['pianoCarlsbad', 'difesaPeggiore']],
    ] },
  { id: 'finali', emoji: '🏁', nome: 'Finali', colore: '#7eb3e0', fase: 'finale',
    breve: 'Finali teorici e puzzle di finale',
    temi: [
      ['Pedoni e promozione', ['pawnEndgame', 'advancedPawn', 'promotion']],
      ['Pezzi leggeri', ['bishopEndgame', 'knightEndgame']],
      ['Torre e Donna', ['rookEndgame', 'queenEndgame', 'queenRookEndgame']],
      ['Decidere se cambiare', ['cambioTorri']],
      ['Finali misti', ['endgame', 'finaliEssenziali']],
    ] },
  { id: 'calcolo', emoji: '🧠', nome: 'Calcolo', colore: '#a3c862', fase: 'base',
    breve: 'Combinazioni brevi e lunghe',
    temi: [['Dalla breve alla lunga', ['short', 'long', 'veryLong']], ['Senza tema annunciato', ['calcoloMisto', 'master', 'superGM']]] },
];

/* Puzzle: dato interno (colore e stato); nel menu i Puzzle stanno dentro «Allenati» (#allenamento). */
export const PUZZLE = { id: 'puzzle', emoji: '🧩', nome: 'Puzzle', colore: '#f08a5d', breve: 'Puzzle su misura, puzzle del giorno, test d’ingresso' };

/* Esercizi trasversali: stanno sotto le sezioni per argomento. */
export const ESERCIZI = [
  { id: 'errori', emoji: '🎯', nome: 'I tuoi errori', colore: '#d9645a', breve: 'Le posizioni sbagliate nelle tue partite, da rifare' },
  { id: 'ripasso', emoji: '🔁', nome: 'Ripasso', colore: '#e9b04a', breve: 'Errori e lezioni da rivedere oggi' },
];

export const RIEPILOGO = { id: '', emoji: '🏠', nome: 'Riepilogo' };
/* Niente fila di schede delle sezioni (Saverio 02/12): si entra dai riquadri di Allenati e da ogni sezione si torna
   col tasto a sinistra del titolo (sul telefono solo la freccia). */
export const indietroHtml = (href = '#allenamento', nome = 'Allenati') =>
  `<a class="back al-indietro" href="${href}" aria-label="Torna a ${nome}" title="Torna a ${nome}"><span aria-hidden="true">&larr;</span><span class="t">${nome}</span></a>`;

export const categoria = id => CATEGORIE.find(c => c.id === id) || ESERCIZI.find(c => c.id === id) || (id === 'puzzle' ? PUZZLE : null);
export const temiDi = c => (c && c.temi ? c.temi.flatMap(([, t]) => t) : []);
export const categoriaDelTema = t => CATEGORIE.find(c => temiDi(c).includes(t)) || null;

/* Una riga per tema, con la voce del maestro: che cosa si allena e che cosa cercare. */
export const SPIEGA = {
  discoveredCheck: 'Sposti un pezzo e quello dietro dà scacco: il pezzo che si muove è libero di colpire dove vuole.',
  castling: 'A volte la mossa giusta è arroccare: il Re va al sicuro e la Torre entra in gioco nello stesso tempo.',
  pillsburysMate: 'La Torre dà matto sulla colonna g mentre l’Alfiere, dalla grande diagonale, chiude la fuga del Re.',
  operaMate: 'La Torre dà matto sull’ultima traversa e l’Alfiere la protegge da lontano.',
  epauletteMate: 'Il Re ha i suoi pezzi ai due lati, come spalline: uno scacco frontale basta.',
  cornerMate: 'Il Re è chiuso nell’angolo: Torre o Donna e Cavallo gli tolgono le ultime case.',
  swallowstailMate: 'La Donna dà matto a contatto, protetta; le due case dietro al Re sono occupate dai suoi pezzi.',
  triangleMate: 'Donna e Torre a una casa dal Re, sulla stessa linea: insieme formano un triangolo senza uscita.',
  morphysMate: 'L’Alfiere dà scacco sulla diagonale e la Torre chiude la colonna accanto al Re nell’angolo.',
  blindSwineMate: 'Due Torri sulla settima traversa: mangiano quello che trovano e danno matto vicino all’angolo.',
  killBoxMate: 'La Torre dà scacco accanto al Re e la Donna la protegge: il Re resta chiuso in un quadrato di 3 case per 3.',
  vukovicMate: 'Torre e Cavallo insieme: la Torre dà matto protetta da un terzo pezzo, il Cavallo copre le fughe.',
  balestraMate: 'L’Alfiere dà matto da lontano e la Donna, poco più in là, chiude tutte le case di fuga.',
  queenRookEndgame: 'Donna e Torre per parte: il Re scoperto conta più del materiale, e ogni scacco va controllato.',
  short: 'Due mosse di calcolo: il colpo e la risposta che lo rende decisivo.',
  master: 'Posizioni da partite fra giocatori titolati: trova la mossa che decide.',
  superGM: 'Posizioni dalle partite dei più forti giocatori del mondo: la mossa c’è, ma va cercata con calma.',
  finaliEssenziali: 'Sei pezzi o meno sulla scacchiera: ogni mossa conta e una sola porta al risultato giusto.',
  hangingPiece: 'Un pezzo lasciato senza difesa: prima di tutto, guarda che cosa è in presa.',
  fork: 'Un solo pezzo attacca due bersagli: l’avversario ne salva uno solo.',
  pin: 'Il pezzo davanti non può muoversi senza scoprire quello più prezioso dietro.',
  skewer: 'L’inchiodatura al contrario: davanti c’è il pezzo grosso, che deve spostarsi.',
  discoveredAttack: 'Sposti un pezzo e scopri l’attacco di quello che stava dietro.',
  trappedPiece: 'Un pezzo senza case di fuga: attaccalo e cade da solo.',
  capturingDefender: 'Elimina il pezzo che difende, poi prendi quello che era difeso.',
  deflection: 'Allontana il difensore dalla casa o dal pezzo che proteggeva.',
  attraction: 'Attira un pezzo avversario sulla casa dove diventa un bersaglio.',
  sacrifice: 'Dai materiale per ottenere di più: matto, promozione o un attacco vincente.',
  clearance: 'Togli di mezzo un tuo pezzo per liberare una casa o una linea.',
  interference: 'Metti un pezzo fra il difensore e ciò che difende: il collegamento si spezza.',
  xRayAttack: 'Un pezzo agisce attraverso un altro, come se lo vedesse in trasparenza.',
  mateIn1: 'Il colpo finale: trova lo scacco che non lascia scampo.',
  mateIn2: 'Una mossa che prepara, una che chiude. Guarda prima gli scacchi.',
  mateIn3: 'Tre mosse forzate: scacchi e catture finché il Re non ha più case.',
  mateIn4: 'Quattro mosse di matto: ogni risposta del Re va controllata.',
  mateIn5: 'Sequenze lunghe di matto: ogni mossa deve essere forzante.',
  doubleCheck: 'Due pezzi danno scacco insieme: l’unica difesa è muovere il Re.',
  intermezzo: 'Prima di riprendere, una mossa che cambia i conti: scacco, minaccia o cattura.',
  enPassant: 'La presa al varco: vale solo subito dopo la spinta di due case.',
  underPromotion: 'A volte la Donna non basta: un Cavallo dà scacco, una Torre evita lo stallo.',
  anastasiaMate: 'Cavallo e Torre: il Re chiuso sul bordo dal suo stesso pedone.',
  arabianMate: 'Torre e Cavallo nell’angolo: il Cavallo difende la Torre e chiude la fuga.',
  hookMate: 'Torre, Cavallo e pedone si sostengono a catena: il Re resta agganciato.',
  bodenMate: 'Due Alfieri incrociati contro il Re arroccato sul lato di Donna.',
  dovetailMate: 'La Donna a contatto col Re, che ha le due fughe chiuse dai suoi pezzi.',
  doubleBishopMate: 'Due Alfieri su diagonali vicine tolgono ogni casa al Re.',
  kingsideAttack: 'Il Re arroccato corto è il bersaglio: apri le linee verso di lui.',
  queensideAttack: 'L’azione è sull’altra ala: pedoni e pezzi verso il lato di Donna.',
  backRankMate: 'Il Re chiuso dai suoi pedoni sull’ultima traversa.',
  smotheredMate: 'Il Cavallo dà matto a un Re soffocato dai suoi stessi pezzi.',
  attackingF2F7: 'La casa più debole all’inizio: f7 (o f2), difesa solo dal Re.',
  exposedKing: 'Un Re senza riparo: apri le linee e porta i pezzi all’attacco.',
  middlegame: 'Posizioni di mediogioco con un’idea concreta da trovare.',
  quietMove: 'Nessuno scacco, nessuna cattura: eppure è la mossa che decide.',
  defensiveMove: 'Non sempre si attacca: trova la difesa che tiene in piedi la posizione.',
  zugzwang: 'L’avversario deve muovere, e ogni sua mossa peggiora le cose.',
  advantage: 'Hai qualcosa in più: trova la mossa che lo rende concreto.',
  crushing: 'La posizione è vinta: scegli la strada più netta, senza regalare nulla.',
  equality: 'Sei in difficoltà: trova l’unica mossa che salva la partita.',
  teoriaMossa: 'La prima mossa della Siciliana, la mossa della Najdorf: trova la mossa che fa nascere la linea.',
  riconosciApertura: 'Una posizione e quattro nomi: riconosci l’apertura da come stanno i pezzi.',
  teoriaLinea: 'Gioca tutte le mosse di un colore di una variante; l’avversario risponde da solo.',
  erroreApertura: 'Nelle prime mosse l’avversario sbaglia una mossa naturale: trova come punirla.',
  pawnEndgame: 'Opposizione, quadrato, case critiche: ogni tempo conta.',
  rookEndgame: 'I finali più frequenti: Torre attiva, Re vicino ai pedoni.',
  pianoCarlsbad: 'Rottura in e4 o spinta b5? Prima guarda che cosa fanno i pezzi avversari quando la struttura si apre.',
  difesaPeggiore: 'Una sola mossa salva la partita: scegli la posizione di patta e la casa da cui ci arrivi in tempo.',
  calcoloMisto: 'Nessun tema annunciato: combinazione, mossa tranquilla o cambio? Prima guarda che cosa è attaccato e come sta il Re.',
  cambioTorri: 'Cambiare le Torri o tenerle? Conta il finale di pedoni, e un solo tempo può decidere.',
  bishopEndgame: 'Alfiere buono e cattivo, case del colore giusto.',
  knightEndgame: 'Il Cavallo è lento: conta bene le mosse per arrivare in tempo.',
  queenEndgame: 'Scacchi perpetui e Re che si nasconde: precisione assoluta.',
  endgame: 'Finali misti: Re attivo, pedoni passati, tecnica.',
  advancedPawn: 'Un pedone vicino alla promozione vale quanto un pezzo.',
  promotion: 'Porta il pedone a Donna, anche a costo di un sacrificio.',
  long: 'Quattro mosse o più: calcola fino in fondo prima di muovere.',
  veryLong: 'Sequenze molto lunghe: la vera prova del calcolo.',
};
