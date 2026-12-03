/* Unità «Fissare le debolezze» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "fissare-le-debolezze",
 "livello": 5,
 "titolo": "Fissare le debolezze",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqk2r/2ppbppp/p1n2n2/1p2p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w kq b6 0 7",
  "orient": "w",
  "arrows": [
   [
    "a4",
    "b3"
   ]
  ],
  "hl": [
   "b3"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Fissare le debolezze",
   "type": "theory",
   "fen": "r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 b kq - 0 8",
   "orient": "b",
   "arrows": [
    [
     "e8",
     "g8"
    ]
   ],
   "hl": [
    "g8"
   ],
   "html": "<p>Fissare una debolezza vuol dire impedire all&#39;avversario di muoverla, scambiarla o difenderla con un altro pedone. Un pedone fisso è un bersaglio che non può sfuggire: prima di attaccare un pedone debole conviene assicurarsi che non possa avanzare. Di solito si ottiene controllando, o meglio occupando, la casa davanti a lui.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1bq1rk1/2p1bppp/pn1p1n2/1p6/3PP2N/1B5P/PP3PP1/RNBQR1K1 w - - 1 13",
   "orient": "w",
   "arrows": [
    [
     "h4",
     "f3"
    ]
   ],
   "hl": [
    "f3"
   ],
   "html": "<p>Quando il bersaglio è fisso, il piano è aggiungere attaccanti, scambiare i difensori e catturarlo quando gli attaccanti superano i difensori. Ma anche il difensore ha risorse, e mentre protegge un pedone debole i suoi pezzi diventano passivi: questo apre spesso altre porte, come una colonna o la settima.</p><div class=\"callout\">Un bersaglio che non può muoversi né scambiarsi non può sfuggire: prima si fissa, poi si attacca.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/2ppbppp/p1n2n2/1p2p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w kq b6 0 7",
   "answer": "b3",
   "casaVuota": true,
   "skill": "Fissare le debolezze",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>fissare le debolezze</b>.</p>",
   "ok": "Esatto: Ab3.",
   "hint": "Un bersaglio che non può muoversi né scambiarsi non può sfuggire: prima si fissa, poi si attacca."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bqk2r/2p1bppp/p1np1n2/1p2p3/4P3/1BP2N2/PP1P1PPP/RNBQR1K1 b kq - 0 8",
   "orient": "b",
   "line": [
    "e8g8"
   ],
   "alternative": [
    "c6a5",
    "c8g4"
   ],
   "skill": "Fissare le debolezze",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: fissare le debolezze."
   ],
   "hintSq": "e8",
   "ok": "Esatto: O-O è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1bq1rk1/2p1bppp/pn1p1n2/1p6/3PP2N/1B5P/PP3PP1/RNBQR1K1 w - - 1 13",
   "orient": "w",
   "line": [
    "h4f3"
   ],
   "alternative": [
    "b1d2",
    "b3c2"
   ],
   "skill": "Fissare le debolezze",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "h4",
   "ok": "Esatto: Cf3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r1bq1rk1/2p1bppp/pn3n2/1p1pP3/3P4/1B3N1P/PP3PP1/RNBQR1K1 b - - 0 14",
   "orient": "b",
   "arrows": [
    [
     "f6",
     "e4"
    ]
   ],
   "hl": [
    "e4"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1bq1rk1/2pnbppp/p2p1n2/1p2p3/3PP2N/1BP4P/PP3PP1/RNBQR1K1 b - - 2 11",
   "meta": "Fischer – Barczay, 1967. Una partita che mostra bene il tema «Fissare le debolezze»: un bersaglio che non può muoversi né scambiarsi non può sfuggire: prima si fissa, poi si attacca.",
   "moves": [
    "exd4",
    "cxd4",
    "Nb6",
    "Nf3",
    "d5",
    "e5",
    "Ne4",
    "Nbd2"
   ],
   "note": {
    "4": "Una scelta tipica del tema «fissare le debolezze»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r1bq1rk1/2p1bppp/pn3n2/1p1pP3/3P4/1B3N1P/PP3PP1/RNBQR1K1 b - - 0 14",
   "orient": "b",
   "line": [
    "f6e4"
   ],
   "skill": "Fissare le debolezze",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "f6",
   "ok": "Esatto: Ce4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Fissare le debolezze",
     "q": "Quale frase descrive «Fissare le debolezze»?",
     "opts": [
      "Meno isole significano struttura migliore, ma spesso le isole sono il prezzo di un vantaggio altrove.",
      "Un bersaglio che non può muoversi né scambiarsi non può sfuggire: prima si fissa, poi si attacca.",
      "Una diagonale di pedoni che si difendono: si attacca dalla parte verso cui punta e si colpisce la base."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Fissare le debolezze»: un bersaglio che non può muoversi né scambiarsi non può sfuggire: prima si fissa, poi si attacca."
    },
    {
     "type": "play",
     "fen": "r2q1rk1/2p1bppp/pn6/1p1pPb2/3P4/5N1P/PPBB1PP1/R2QR1K1 b - - 2 17",
     "orient": "b",
     "line": [
      "f5c2"
     ],
     "alternative": [
      "d8d7"
     ],
     "skill": "Fissare le debolezze",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Axc2 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "2rq1rk1/2pnbppp/p3P3/1p1p4/3P4/1P3N1P/P1QB1PP1/R3R1K1 b - - 0 20",
     "answer": "e6",
     "casaVuota": false,
     "skill": "Fissare le debolezze",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: fxe6.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Fissare le debolezze",
     "q": "A quale argomento corrisponde: «Un bersaglio che non può muoversi né scambiarsi non può sfuggire: prima si fissa, poi si attacca.»?",
     "opts": [
      "I complessi di colore",
      "Fissare le debolezze",
      "Le maggioranze di pedoni"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Fissare le debolezze»."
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
