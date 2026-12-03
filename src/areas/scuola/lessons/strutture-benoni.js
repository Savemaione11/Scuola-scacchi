/* Unità «Le strutture Benoni» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "strutture-benoni",
 "livello": 5,
 "titolo": "Le strutture Benoni",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbqk2r/pp2bppp/3p2n1/2pPp3/4P2P/2N3P1/PPP2P2/R1BQKBNR w KQkq - 1 7",
  "orient": "w",
  "arrows": [
   [
    "h4",
    "h5"
   ]
  ],
  "hl": [
   "h5"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Le strutture Benoni",
   "type": "theory",
   "fen": "r1b2n1k/2q1r1pn/pp1p1p1p/2pPp2P/P3PP2/1PNBNQP1/2P3K1/R6R w - - 16 28",
   "orient": "w",
   "arrows": [
    [
     "h1",
     "f1"
    ]
   ],
   "hl": [
    "f1"
   ],
   "html": "<p>Nel Benoni il pedone bianco in d5 contro i pedoni neri in c5 e d6 dà spazio al Bianco. Quando il Nero gioca anche ...e5 il centro è chiuso, come nel Benoni ceco. Non ci sono colonne centrali aperte: la partita si decide con rotture d&#39;ala. Il Bianco ha più spazio e può manovrare con calma dietro i pedoni, preparare f4 o agire sull&#39;ala di Donna. Il Nero cerca controgioco con ...f5 o con ...b5.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "2bqrn1k/4r1pn/pp1p1p1p/2pP3P/P1N1PpB1/1PN3P1/2P2R1K/R2Q4 w - - 0 43",
   "orient": "w",
   "arrows": [
    [
     "g3",
     "f4"
    ]
   ],
   "hl": [
    "f4"
   ],
   "html": "<p>Un&#39;avanzata come ...f4 guadagna spazio e chiude pezzi avversari, ma fissa la struttura: il suo valore dipende da ciò che segue. La domanda chiave è sempre la stessa: quando una linea si apre, chi avrà i pezzi pronti per usarla?</p><div class=\"callout\">Con d5 contro c5-d6 il Bianco ha spazio; senza colonne centrali aperte si decide con rotture d&#39;ala come ...f5 o ...b5.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbqk2r/pp2bppp/3p2n1/2pPp3/4P2P/2N3P1/PPP2P2/R1BQKBNR w KQkq - 1 7",
   "answer": "h5",
   "casaVuota": true,
   "skill": "Le strutture Benoni",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>le strutture Benoni</b>.</p>",
   "ok": "Esatto: h5.",
   "hint": "Con d5 contro c5-d6 il Bianco ha spazio; senza colonne centrali aperte si decide con rotture d&#39;ala come ...f5 o ...b5."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1b2n1k/2q1r1pn/pp1p1p1p/2pPp2P/P3PP2/1PNBNQP1/2P3K1/R6R w - - 16 28",
   "orient": "w",
   "line": [
    "h1f1"
   ],
   "alternative": [
    "h1e1",
    "g2f2"
   ],
   "skill": "Le strutture Benoni",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: le strutture Benoni."
   ],
   "hintSq": "h1",
   "ok": "Esatto: Thf1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "2bqrn1k/4r1pn/pp1p1p1p/2pP3P/P1N1PpB1/1PN3P1/2P2R1K/R2Q4 w - - 0 43",
   "orient": "w",
   "line": [
    "g3f4"
   ],
   "alternative": [
    "f2f4"
   ],
   "skill": "Le strutture Benoni",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "g3",
   "ok": "Esatto: gxf4 è la scelta della partita. Il motore preferisce di poco Txf4 (vale anche quella)."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "2b1rn1k/6p1/3N1n1p/2pP1p1P/2N1rP1q/1P3Q1B/2P2R1K/R7 w - - 3 49",
   "orient": "w",
   "arrows": [
    [
     "d6",
     "e8"
    ]
   ],
   "hl": [
    "e8"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "2bqrn1k/r5pn/pp1p1p1p/2pPp2P/P1N1PP2/1PN3P1/2P1BR1K/R2Q4 b - - 43 41",
   "meta": "Alekhine – Castillo, 1939. Una partita che mostra bene il tema «Le strutture Benoni»: con d5 contro c5-d6 il Bianco ha spazio; senza colonne centrali aperte si decide con rotture d'ala come ...f5 o ...b5.",
   "moves": [
    "Rae7",
    "Bg4",
    "exf4",
    "gxf4",
    "f5",
    "Bh3",
    "b5",
    "axb5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «le strutture Benoni»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "2b1rn1k/6p1/3N1n1p/2pP1p1P/2N1rP1q/1P3Q1B/2P2R1K/R7 w - - 3 49",
   "orient": "w",
   "line": [
    "d6e8"
   ],
   "alternative": [
    "f3g3",
    "d6e4"
   ],
   "skill": "Le strutture Benoni",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "d6",
   "ok": "Esatto: Cxe8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Le strutture Benoni",
     "q": "Quale frase descrive «Le strutture Benoni»?",
     "opts": [
      "Case che l'avversario non può più controllare coi pedoni, dove un pezzo si installa in modo stabile.",
      "L'attacco di minoranza e le idee centrali dalla struttura più frequente delle partite di Donna.",
      "Con d5 contro c5-d6 il Bianco ha spazio; senza colonne centrali aperte si decide con rotture d'ala come ...f5 o ...b5."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Le strutture Benoni»: con d5 contro c5-d6 il Bianco ha spazio; senza colonne centrali aperte si decide con rotture d'ala come ...f5 o ...b5."
    },
    {
     "type": "play",
     "fen": "4r2k/1b4p1/6np/2pP1P1q/2N3p1/1P4Q1/2P2RK1/3R4 w - - 3 55",
     "orient": "w",
     "line": [
      "f5g6"
     ],
     "alternative": [
      "g2g1"
     ],
     "skill": "Le strutture Benoni",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: fxg6 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "7k/6p1/6Pp/2pq4/2N3p1/1P4Q1/2P5/5K2 b - - 0 59",
     "answer": "f5",
     "casaVuota": true,
     "skill": "Le strutture Benoni",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Df5+.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Le strutture Benoni",
     "q": "A quale argomento corrisponde: «Con d5 contro c5-d6 il Bianco ha spazio; senza colonne centrali aperte si decide con rotture d'ala come ...f5 o ...b5.»?",
     "opts": [
      "Colonne aperte",
      "Il pedone isolato",
      "Le strutture Benoni"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Le strutture Benoni»."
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
