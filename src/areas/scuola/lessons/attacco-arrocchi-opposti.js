/* Unità «L'attacco con arrocchi opposti» (livello 6) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "attacco-arrocchi-opposti",
 "livello": 6,
 "titolo": "L'attacco con arrocchi opposti",
 "temi": [
  "middlegame",
  "exposedKing"
 ],
 "copertina": {
  "fen": "r1bqk2r/pp1n1ppp/2pbpn2/3p4/2PP4/2N1PN2/PPQ2PPP/R1B1KB1R w KQkq - 3 7",
  "orient": "w",
  "arrows": [
   [
    "c1",
    "d2"
   ]
  ],
  "hl": [
   "d2"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "L'attacco con arrocchi opposti",
   "type": "theory",
   "fen": "r1bqr1k1/1p3ppp/pn6/3pN3/2pPn1P1/4P2P/PPQ2PB1/1KBR3R b - - 2 17",
   "orient": "b",
   "arrows": [
    [
     "e4",
     "d6"
    ]
   ],
   "hl": [
    "d6"
   ],
   "html": "<p>Con i Re arroccati su ali opposte, ciascuno può lanciare i pedoni contro il Re avversario senza indebolire il proprio. Per questo la lotta diventa di solito una gara, e un tempo vale spesso più di un pedone. I pedoni avanzano per provocare scambi e aprire colonne, e i pezzi si preparano dietro per entrare da quelle colonne.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r2qr1k1/1p4pp/1n1n1p2/pb1p4/2pP2P1/2B1PN1P/PP2QPB1/1KR4R b - - 7 23",
   "orient": "b",
   "arrows": [
    [
     "b6",
     "a4"
    ]
   ],
   "hl": [
    "a4"
   ],
   "html": "<p>Due precauzioni. Ogni scambio di pedoni apre linee per entrambi, quindi prima di avanzare ci si chiede chi potrà usarle. E l&#39;attacco non deve per forza finire in matto: i pedoni avanzati contro il Re possono diventare passati e decidere il finale.</p><div class=\"callout\">Con i Re sulle ali opposte i pedoni possono lanciarsi contro il Re nemico senza indebolire il proprio: è una gara di tempi.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/pp1n1ppp/2pbpn2/3p4/2PP4/2N1PN2/PPQ2PPP/R1B1KB1R w KQkq - 3 7",
   "answer": "d2",
   "casaVuota": true,
   "skill": "L'attacco con arrocchi opposti",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>l&#39;attacco con arrocchi opposti</b>.</p>",
   "ok": "Esatto: Ad2.",
   "hint": "Con i Re sulle ali opposte i pedoni possono lanciarsi contro il Re nemico senza indebolire il proprio: è una gara di tempi."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bqr1k1/1p3ppp/pn6/3pN3/2pPn1P1/4P2P/PPQ2PB1/1KBR3R b - - 2 17",
   "orient": "b",
   "line": [
    "e4d6"
   ],
   "alternative": [
    "c8e6"
   ],
   "skill": "L'attacco con arrocchi opposti",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: l&#39;attacco con arrocchi opposti."
   ],
   "hintSq": "e4",
   "ok": "Esatto: Cd6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r2qr1k1/1p4pp/1n1n1p2/pb1p4/2pP2P1/2B1PN1P/PP2QPB1/1KR4R b - - 7 23",
   "orient": "b",
   "line": [
    "b6a4"
   ],
   "alternative": [
    "b5d7",
    "d6e4"
   ],
   "skill": "L'attacco con arrocchi opposti",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "b6",
   "ok": "Esatto: Ca4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r5rk/1p1q3p/5p2/p2p2n1/2pP1N2/2P1PP1P/PR6/K2Q3R b - - 2 35",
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
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r2qr1k1/1p4pp/1n1n1p2/p2p4/b1pP2P1/4PN1P/PPQ2PB1/1KR1B2R w - - 4 22",
   "meta": "Taimanov – Botvinnik, 1952. Una partita che mostra bene il tema «L'attacco con arrocchi opposti»: con i Re sulle ali opposte i pedoni possono lanciarsi contro il Re nemico senza indebolire il proprio: è una gara di tempi.",
   "moves": [
    "Qe2",
    "Bb5",
    "Bc3",
    "Na4",
    "g5",
    "Bd7",
    "gxf6",
    "Bf5+"
   ],
   "note": {
    "4": "Una scelta tipica del tema «l'attacco con arrocchi opposti»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r5rk/1p1q3p/5p2/p2p2n1/2pP1N2/2P1PP1P/PR6/K2Q3R b - - 2 35",
   "orient": "b",
   "line": [
    "b7b5"
   ],
   "skill": "L'attacco con arrocchi opposti",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "b7",
   "ok": "Esatto: b5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "L'attacco con arrocchi opposti",
     "q": "Quale frase descrive «L'attacco con arrocchi opposti»?",
     "opts": [
      "Con i Re sulle ali opposte i pedoni possono lanciarsi contro il Re nemico senza indebolire il proprio: è una gara di tempi.",
      "Un elenco di fattori (materiale, sicurezza del Re, struttura, attività) per capire chi sta meglio e di quanto.",
      "Un pezzo sulla casa davanti al passato lo ferma, lo rende inoffensivo e libera tempo per giocare altrove."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «L'attacco con arrocchi opposti»: con i Re sulle ali opposte i pedoni possono lanciarsi contro il Re nemico senza indebolire il proprio: è una gara di tempi."
    },
    {
     "type": "play",
     "fen": "4r2k/3q3p/4rp2/pp1p4/2pPP2P/2P2P2/PR6/K2QR3 w - - 1 40",
     "orient": "w",
     "line": [
      "b2e2"
     ],
     "alternative": [
      "h4h5",
      "b2b1"
     ],
     "skill": "L'attacco con arrocchi opposti",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Tbe2 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "4r2k/7p/4r3/3pp3/1ppP3P/5P2/P3R3/K3R3 w - - 0 46",
     "answer": "e5",
     "casaVuota": false,
     "skill": "L'attacco con arrocchi opposti",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Txe5.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "L'attacco con arrocchi opposti",
     "q": "A quale argomento corrisponde: «Con i Re sulle ali opposte i pedoni possono lanciarsi contro il Re nemico senza indebolire il proprio: è una gara di tempi.»?",
     "opts": [
      "L'attacco con arrocchi opposti",
      "Alfiere buono e cattivo",
      "La coppia degli Alfieri"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «L'attacco con arrocchi opposti»."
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
