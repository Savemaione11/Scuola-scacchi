/* Unità «Il centro classico di pedoni» (livello 4) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "centro-classico",
 "livello": 4,
 "titolo": "Il centro classico di pedoni",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbqk2r/ppp1ppbp/1n4p1/8/3PP3/2N2P2/PP4PP/R1BQKBNR w KQkq - 3 7",
  "orient": "w",
  "arrows": [
   [
    "c1",
    "e3"
   ]
  ],
  "hl": [
   "e3"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Il centro classico di pedoni",
   "type": "theory",
   "fen": "rnbq1rk1/pp2ppbp/6p1/3n4/4PP2/1Q2BN2/PP4PP/R3KB1R w KQ - 0 13",
   "orient": "w",
   "arrows": [
    [
     "e4",
     "d5"
    ]
   ],
   "hl": [
    "d5"
   ],
   "html": "<p>Il centro classico è la coppia di pedoni in d4 ed e4 (o d5 ed e5 per il Nero). Controlla c5, d5, e5 e f5, lascia sviluppare i pezzi dietro di sé e minaccia di avanzare per cacciare i pezzi nemici. È alla base di quasi ogni piano d&#39;apertura.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r4rk1/ppq1pp1p/5npQ/3P4/2P5/5R2/P3B1PP/R6K b - - 0 23",
   "orient": "b",
   "arrows": [
    [
     "b7",
     "b5"
    ]
   ],
   "hl": [
    "b5"
   ],
   "html": "<p>Ma un centro di pedoni è forte solo se sostenuto dai pezzi. Ogni avanzata lascia case alle spalle che nessun pedone guarda, e un pedone avanzato può restare isolato e diventare bersaglio. Chi lo affronta lo attacca con rotture di pedone, come ...c5 o ...c6, e con la pressione dei pezzi sui pedoni che lo formano. La domanda chiave è chi lo sostiene meglio.</p><div class=\"callout\">La coppia d4-e4 controlla il centro e dà spazio ai pezzi, ma va sostenuta e prima o poi attaccata.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbqk2r/ppp1ppbp/1n4p1/8/3PP3/2N2P2/PP4PP/R1BQKBNR w KQkq - 3 7",
   "answer": "e3",
   "casaVuota": true,
   "skill": "Il centro classico di pedoni",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il centro classico di pedoni</b>.</p>",
   "ok": "Esatto: Ae3.",
   "hint": "La coppia d4-e4 controlla il centro e dà spazio ai pezzi, ma va sostenuta e prima o poi attaccata."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "rnbq1rk1/pp2ppbp/6p1/3n4/4PP2/1Q2BN2/PP4PP/R3KB1R w KQ - 0 13",
   "orient": "w",
   "line": [
    "e4d5"
   ],
   "skill": "Il centro classico di pedoni",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il centro classico di pedoni."
   ],
   "hintSq": "e4",
   "ok": "Esatto: exd5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r4rk1/ppq1pp1p/5npQ/3P4/2P5/5R2/P3B1PP/R6K b - - 0 23",
   "orient": "b",
   "line": [
    "b7b5"
   ],
   "skill": "Il centro classico di pedoni",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "b7",
   "ok": "Esatto: b5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "2r2rk1/p4pqp/1n2p1p1/1P6/PQ6/3R4/4B1PP/4R2K w - - 3 31",
   "orient": "w",
   "arrows": [
    [
     "a4",
     "a5"
    ]
   ],
   "hl": [
    "a5"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r4rk1/ppq1pp1p/5np1/3P4/2P3b1/4QN2/P3B1PP/R4R1K w - - 6 22",
   "meta": "Euwe – Reshevsky, 1938. Una partita che mostra bene il tema «Il centro classico di pedoni»: la coppia d4-e4 controlla il centro e dà spazio ai pezzi, ma va sostenuta e prima o poi attaccata.",
   "moves": [
    "Qh6",
    "Bxf3",
    "Rxf3",
    "b5",
    "cxb5",
    "Qe5",
    "Re1",
    "Nxd5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il centro classico di pedoni»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "2r2rk1/p4pqp/1n2p1p1/1P6/PQ6/3R4/4B1PP/4R2K w - - 3 31",
   "orient": "w",
   "line": [
    "a4a5"
   ],
   "alternative": [
    "d3d4",
    "b4a3"
   ],
   "skill": "Il centro classico di pedoni",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "a4",
   "ok": "Esatto: a5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il centro classico di pedoni",
     "q": "Quale frase descrive «Il centro classico di pedoni»?",
     "opts": [
      "La coppia d4-e4 controlla il centro e dà spazio ai pezzi, ma va sostenuta e prima o poi attaccata.",
      "Case che l'avversario non può più controllare coi pedoni, dove un pezzo si installa in modo stabile.",
      "L'attacco di minoranza e le idee centrali dalla struttura più frequente delle partite di Donna."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Il centro classico di pedoni»: la coppia d4-e4 controlla il centro e dà spazio ai pezzi, ma va sostenuta e prima o poi attaccata."
    },
    {
     "type": "play",
     "fen": "1r4k1/p4p1p/6p1/P7/Q7/2q5/6PP/3r1R1K w - - 0 40",
     "orient": "w",
     "line": [
      "f1d1"
     ],
     "skill": "Il centro classico di pedoni",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Txd1 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "8/5pk1/p7/P5pp/5r2/2q4P/Q5PK/R7 b - - 3 50",
     "answer": "g4",
     "casaVuota": true,
     "skill": "Il centro classico di pedoni",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: g4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il centro classico di pedoni",
     "q": "A quale argomento corrisponde: «La coppia d4-e4 controlla il centro e dà spazio ai pezzi, ma va sostenuta e prima o poi attaccata.»?",
     "opts": [
      "Il centro classico di pedoni",
      "Colonne aperte",
      "Il pedone isolato"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il centro classico di pedoni»."
    }
   ]
  },
  {
   "kind": "Fine",
   "title": "Lezione completata",
   "type": "summary"
  }
 ]
};
