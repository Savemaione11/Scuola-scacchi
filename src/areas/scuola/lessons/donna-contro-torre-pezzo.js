/* Unità «Donna contro Torre e pezzo leggero» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "donna-contro-torre-pezzo",
 "livello": 5,
 "titolo": "Donna contro Torre e pezzo leggero",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rn1qkb1r/pp3ppp/2p1pn2/8/3PN3/3B1Q1P/PPP2PP1/R1B1K2R b KQkq - 0 8",
  "orient": "b",
  "arrows": [
   [
    "d8",
    "d4"
   ]
  ],
  "hl": [
   "d4"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Donna contro Torre e pezzo leggero",
   "type": "theory",
   "fen": "2r1k2r/pp1nbp1p/2p1p1p1/8/8/2P1Q2P/P4PP1/1B1R2K1 b k - 3 20",
   "orient": "b",
   "arrows": [
    [
     "d7",
     "c5"
    ]
   ],
   "hl": [
    "c5"
   ],
   "html": "<p>Sulla carta la Donna (9) equivale a una Torre e un pezzo leggero (5+3) più un pedone. L&#39;esito dipende da due cose: se i pezzi possono proteggersi tra loro e se ci sono pedoni da vincere. La Donna è forte contro pezzi sciolti, e la sua arma è il doppio attacco: uno scacco che attacca anche un pezzo non difeso, o una minaccia a due pedoni su ali diverse.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "3r2k1/pp3pb1/2p1p1p1/2n3Q1/8/2P5/P1B2PP1/5K2 b - - 0 29",
   "orient": "b",
   "arrows": [
    [
     "d8",
     "d5"
    ]
   ],
   "hl": [
    "d5"
   ],
   "html": "<p>Chi ha la Donna cerca bersagli separati, apre il Re avversario e porta avanti il proprio Re per sostenere i pedoni. Torre e pezzo sono forti se restano insieme, protetti da pedoni o a vicenda, e se hanno pedoni in più: costruiscono una fortezza, chiudono fuori la Donna e spingono un passato.</p><div class=\"callout\">Contano la coordinazione e i pedoni: la Donna punisce i pezzi sciolti, Torre e pezzo si difendono restando uniti.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "rn1qkb1r/pp3ppp/2p1pn2/8/3PN3/3B1Q1P/PPP2PP1/R1B1K2R b KQkq - 0 8",
   "answer": "d4",
   "casaVuota": false,
   "skill": "Donna contro Torre e pezzo leggero",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>Donna contro Torre e pezzo leggero</b>.</p>",
   "ok": "Esatto: Dxd4.",
   "hint": "Contano la coordinazione e i pedoni: la Donna punisce i pezzi sciolti, Torre e pezzo si difendono restando uniti."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "2r1k2r/pp1nbp1p/2p1p1p1/8/8/2P1Q2P/P4PP1/1B1R2K1 b k - 3 20",
   "orient": "b",
   "line": [
    "d7c5"
   ],
   "alternative": [
    "d7b6",
    "b7b6"
   ],
   "skill": "Donna contro Torre e pezzo leggero",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: Donna contro Torre e pezzo leggero."
   ],
   "hintSq": "d7",
   "ok": "Esatto: Cc5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "3r2k1/pp3pb1/2p1p1p1/2n3Q1/8/2P5/P1B2PP1/5K2 b - - 0 29",
   "orient": "b",
   "line": [
    "d8d5"
   ],
   "skill": "Donna contro Torre e pezzo leggero",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "d8",
   "ok": "Esatto: Td5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "8/pn2kp2/1pp1pbp1/3r4/5P2/2P1Q1P1/P1B3K1/8 w - - 14 40",
   "orient": "w",
   "arrows": [
    [
     "c3",
     "c4"
    ]
   ],
   "hl": [
    "c4"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "3r2k1/pp3pb1/2p1p1p1/2nr4/6R1/2P1Q3/P1B2PP1/5K2 w - - 6 28",
   "meta": "Korchnoi – Spassky, 1959. Una partita che mostra bene il tema «Donna contro Torre e pezzo leggero»: contano la coordinazione e i pedoni: la Donna punisce i pezzi sciolti, Torre e pezzo si difendono restando uniti.",
   "moves": [
    "Rg5",
    "Rxg5",
    "Qxg5",
    "Rd5",
    "Qe3",
    "Bf6",
    "f4",
    "Kg7"
   ],
   "note": {
    "4": "Una scelta tipica del tema «Donna contro Torre e pezzo leggero»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "8/pn2kp2/1pp1pbp1/3r4/5P2/2P1Q1P1/P1B3K1/8 w - - 14 40",
   "orient": "w",
   "line": [
    "c3c4"
   ],
   "alternative": [
    "c2b3",
    "c2a4"
   ],
   "skill": "Donna contro Torre e pezzo leggero",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "c3",
   "ok": "Esatto: c4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Donna contro Torre e pezzo leggero",
     "q": "Quale frase descrive «Donna contro Torre e pezzo leggero»?",
     "opts": [
      "Contano la coordinazione e i pedoni: la Donna punisce i pezzi sciolti, Torre e pezzo si difendono restando uniti.",
      "Case che l'avversario non può più controllare coi pedoni, dove un pezzo si installa in modo stabile.",
      "L'attacco di minoranza e le idee centrali dalla struttura più frequente delle partite di Donna."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Donna contro Torre e pezzo leggero»: contano la coordinazione e i pedoni: la Donna punisce i pezzi sciolti, Torre e pezzo si difendono restando uniti."
    },
    {
     "type": "play",
     "fen": "6k1/p3bp2/1pp1p1p1/r7/P1P2P2/1Q4P1/6K1/8 b - - 23 56",
     "orient": "b",
     "line": [
      "g8g7"
     ],
     "alternative": [
      "e7f6",
      "e7f8"
     ],
     "skill": "Donna contro Torre e pezzo leggero",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Rg7 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "8/5pk1/pp3bp1/r1p5/P1P3P1/3K4/8/3Q4 b - - 1 77",
     "answer": "b5",
     "casaVuota": true,
     "skill": "Donna contro Torre e pezzo leggero",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: b5.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Donna contro Torre e pezzo leggero",
     "q": "A quale argomento corrisponde: «Contano la coordinazione e i pedoni: la Donna punisce i pezzi sciolti, Torre e pezzo si difendono restando uniti.»?",
     "opts": [
      "Donna contro Torre e pezzo leggero",
      "Colonne aperte",
      "Il pedone isolato"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Donna contro Torre e pezzo leggero»."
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
