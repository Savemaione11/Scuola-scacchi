/* Unità «Il blocco del pedone passato» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "blocco-pedone-passato",
 "livello": 5,
 "titolo": "Il blocco del pedone passato",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbq1rk1/ppp1bppp/3p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQ - 3 7",
  "orient": "w",
  "arrows": [
   [
    "e1",
    "g1"
   ]
  ],
  "hl": [
   "g1"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Il blocco del pedone passato",
   "type": "theory",
   "fen": "r1bq1rk1/ppp1bppp/2Np1n2/8/4P3/2N5/PPP1BPPP/R1BQ1RK1 b - - 0 8",
   "orient": "b",
   "arrows": [
    [
     "b7",
     "c6"
    ]
   ],
   "hl": [
    "c6"
   ],
   "html": "<p>Un pedone passato è forte perché minaccia di avanzare, e ogni passo costringe l&#39;avversario a dedicargli più pezzi. Il rimedio, formulato da Nimzowitsch, è bloccarlo: mettere un pezzo sulla casa davanti. Un passato bloccato smette di essere una minaccia e protegge anche il pezzo che lo blocca dagli attacchi frontali.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1b2rk1/p1pqb2p/2p1n1p1/Q2pPp2/N4P2/1P2B3/P1P1B1PP/R4RK1 w - - 6 16",
   "orient": "w",
   "arrows": [
    [
     "a1",
     "d1"
    ]
   ],
   "hl": [
    "d1"
   ],
   "html": "<p>Il miglior bloccante è di solito il Cavallo, perché dalla casa di blocco continua ad attaccare le case intorno. Alfiere e Torre bloccano peggio perché perdono parte della loro portata. Bloccare non è l&#39;unica difesa: se chi ha il passato deve difendere il proprio Re, non ha tempo per spingerlo.</p><div class=\"callout\">Un pezzo sulla casa davanti al passato lo ferma, lo rende inoffensivo e libera tempo per giocare altrove.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbq1rk1/ppp1bppp/3p1n2/8/3NP3/2N5/PPP1BPPP/R1BQK2R w KQ - 3 7",
   "answer": "g1",
   "casaVuota": true,
   "skill": "Il blocco del pedone passato",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il blocco del pedone passato</b>.</p>",
   "ok": "Esatto: O-O.",
   "hint": "Un pezzo sulla casa davanti al passato lo ferma, lo rende inoffensivo e libera tempo per giocare altrove."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bq1rk1/ppp1bppp/2Np1n2/8/4P3/2N5/PPP1BPPP/R1BQ1RK1 b - - 0 8",
   "orient": "b",
   "line": [
    "b7c6"
   ],
   "skill": "Il blocco del pedone passato",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il blocco del pedone passato."
   ],
   "hintSq": "b7",
   "ok": "Esatto: bxc6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1b2rk1/p1pqb2p/2p1n1p1/Q2pPp2/N4P2/1P2B3/P1P1B1PP/R4RK1 w - - 6 16",
   "orient": "w",
   "line": [
    "a1d1"
   ],
   "alternative": [
    "a4c5",
    "c2c3"
   ],
   "skill": "Il blocco del pedone passato",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "a1",
   "ok": "Esatto: Tad1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r2r4/pbpq1k1p/2p1n1p1/Q1BpPp2/5P2/1P5R/P1P1B1PP/3R2K1 b - - 4 20",
   "orient": "b",
   "arrows": [
    [
     "f7",
     "g7"
    ]
   ],
   "hl": [
    "g7"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1bq1rk1/p1p1b1np/2p3p1/3pPp2/N4P2/1P2B3/P1PQB1PP/R4RK1 b - - 3 14",
   "meta": "Leonhardt – Nimzowitsch, 1912. Una partita che mostra bene il tema «Il blocco del pedone passato»: un pezzo sulla casa davanti al passato lo ferma, lo rende inoffensivo e libera tempo per giocare altrove.",
   "moves": [
    "Qd7",
    "Qa5",
    "Ne6",
    "Rad1",
    "Rd8",
    "Nc5",
    "Bxc5",
    "Bxc5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il blocco del pedone passato»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r2r4/pbpq1k1p/2p1n1p1/Q1BpPp2/5P2/1P5R/P1P1B1PP/3R2K1 b - - 4 20",
   "orient": "b",
   "line": [
    "f7g7"
   ],
   "alternative": [
    "f7g8",
    "h7h5"
   ],
   "skill": "Il blocco del pedone passato",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "f7",
   "ok": "Esatto: Rg7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il blocco del pedone passato",
     "q": "Quale frase descrive «Il blocco del pedone passato»?",
     "opts": [
      "Un pezzo sulla casa davanti al passato lo ferma, lo rende inoffensivo e libera tempo per giocare altrove.",
      "Un elenco di fattori (materiale, sicurezza del Re, struttura, attività) per capire chi sta meglio e di quanto.",
      "Se i pedoni avversari sono fissi sul colore dell'Alfiere, il Cavallo ha case sicure e bersagli che l'Alfiere non attacca."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Il blocco del pedone passato»: un pezzo sulla casa davanti al passato lo ferma, lo rende inoffensivo e libera tempo per giocare altrove."
    },
    {
     "type": "play",
     "fen": "6rk/2p3rp/p3q3/2p1Pp2/1P1p1p2/Q3B1R1/P1P3bP/3R2K1 w - - 0 34",
     "orient": "w",
     "line": [
      "e3f4"
     ],
     "skill": "Il blocco del pedone passato",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Axf4 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "6rk/2p3rp/p1b5/3qPp2/3p1B2/Q5R1/P1P4P/3R2K1 w - - 0 37",
     "answer": "f2",
     "casaVuota": true,
     "skill": "Il blocco del pedone passato",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Rf2.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il blocco del pedone passato",
     "q": "A quale argomento corrisponde: «Un pezzo sulla casa davanti al passato lo ferma, lo rende inoffensivo e libera tempo per giocare altrove.»?",
     "opts": [
      "Il blocco del pedone passato",
      "Alfiere buono e cattivo",
      "La coppia degli Alfieri"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il blocco del pedone passato»."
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
