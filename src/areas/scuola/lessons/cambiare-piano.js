/* Unità «Passare da un piano all'altro» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "cambiare-piano",
 "livello": 5,
 "titolo": "Passare da un piano all'altro",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqr1k1/3nbppp/p1p1pn2/1pPp2B1/3P4/P1N1PN1P/1PQ2PP1/2R1KB1R b K - 0 11",
  "orient": "b",
  "arrows": [
   [
    "f6",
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
   "title": "Passare da un piano all'altro",
   "type": "theory",
   "fen": "r1bqr1k1/3n1p1p/2p1pbp1/ppPp4/3P1P1P/P1NB1N2/1PQ2PP1/2R1K2R w K - 1 16",
   "orient": "w",
   "arrows": [
    [
     "h4",
     "h5"
    ]
   ],
   "hl": [
    "h5"
   ],
   "html": "<p>Un piano è valido finché risponde alla posizione. Quando un settore si chiude, quando la struttura cambia o quando l&#39;avversario crea una nuova minaccia, il piano va rivisto. Cambiare piano non è improvvisare: è riconoscere che le circostanze sono cambiate e cercare il piano adatto adesso, senza perdere i vantaggi lasciati dalla fase precedente.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "2b1r1k1/4qr1p/2p1p1n1/1pPp1p2/p2P1P1Q/P2B2P1/1PN2P2/2R2K1R w - - 0 28",
   "orient": "w",
   "arrows": [
    [
     "h4",
     "h5"
    ]
   ],
   "hl": [
    "h5"
   ],
   "html": "<p>Il cambiamento può essere geografico, da un&#39;ala all&#39;altra, o di natura, dalla difesa al controgioco. In entrambi i casi si individuano il momento del cambio, la ragione che lo giustifica e il pezzo che assume il nuovo compito. I pezzi senza lavoro su un&#39;ala chiusa sono i primi da trasferire.</p><div class=\"callout\">Un piano vale finché risponde alla posizione: quando il settore si chiude o la struttura cambia, va rivisto.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "r1bqr1k1/3nbppp/p1p1pn2/1pPp2B1/3P4/P1N1PN1P/1PQ2PP1/2R1KB1R b K - 0 11",
   "answer": "h5",
   "casaVuota": true,
   "skill": "Passare da un piano all'altro",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>passare da un piano all&#39;altro</b>.</p>",
   "ok": "Esatto: Ch5.",
   "hint": "Un piano vale finché risponde alla posizione: quando il settore si chiude o la struttura cambia, va rivisto."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bqr1k1/3n1p1p/2p1pbp1/ppPp4/3P1P1P/P1NB1N2/1PQ2PP1/2R1K2R w K - 1 16",
   "orient": "w",
   "line": [
    "h4h5"
   ],
   "alternative": [
    "c3e2"
   ],
   "skill": "Passare da un piano all'altro",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: passare da un piano all&#39;altro."
   ],
   "hintSq": "h4",
   "ok": "Esatto: h5 è la scelta della partita. Il motore preferisce di poco Ce2 (vale anche quella)."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "2b1r1k1/4qr1p/2p1p1n1/1pPp1p2/p2P1P1Q/P2B2P1/1PN2P2/2R2K1R w - - 0 28",
   "orient": "w",
   "line": [
    "h4h5"
   ],
   "alternative": [
    "h4h3",
    "h4h2"
   ],
   "skill": "Passare da un piano all'altro",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "h4",
   "ok": "Esatto: Dh5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "4b3/1r2k1rp/2p1pqn1/1pPp1p2/p2P1P2/P2NQBP1/1P1K1P2/2R1R3 b - - 21 38",
   "orient": "b",
   "arrows": [
    [
     "g6",
     "f8"
    ]
   ],
   "hl": [
    "f8"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "2b1rnk1/2q2r1p/2p1p1p1/1pPp1p1P/p2P1P1Q/P2B2P1/1PN2P2/2R2K1R b - - 4 26",
   "meta": "Alekhine – Chajes, 1923. Una partita che mostra bene il tema «Passare da un piano all'altro»: un piano vale finché risponde alla posizione: quando il settore si chiude o la struttura cambia, va rivisto.",
   "moves": [
    "Qe7",
    "hxg6",
    "Nxg6",
    "Qh5",
    "Qf6",
    "Be2",
    "Rg7",
    "Qf3"
   ],
   "note": {
    "4": "Una scelta tipica del tema «passare da un piano all'altro»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "4b3/1r2k1rp/2p1pqn1/1pPp1p2/p2P1P2/P2NQBP1/1P1K1P2/2R1R3 b - - 21 38",
   "orient": "b",
   "line": [
    "g6f8"
   ],
   "alternative": [
    "h7h6"
   ],
   "skill": "Passare da un piano all'altro",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "g6",
   "ok": "Esatto: Cf8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Passare da un piano all'altro",
     "q": "Quale frase descrive «Passare da un piano all'altro»?",
     "opts": [
      "Un pezzo sulla casa davanti al passato lo ferma, lo rende inoffensivo e libera tempo per giocare altrove.",
      "Un piano vale finché risponde alla posizione: quando il settore si chiude o la struttura cambia, va rivisto.",
      "Un elenco di fattori (materiale, sicurezza del Re, struttura, attività) per capire chi sta meglio e di quanto."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Passare da un piano all'altro»: un piano vale finché risponde alla posizione: quando il settore si chiude o la struttura cambia, va rivisto."
    },
    {
     "type": "play",
     "fen": "1r3n1R/1k2r3/2p1pqp1/1pPp1pN1/p2P1P2/P3Q1P1/1P1K1P2/7R w - - 10 55",
     "orient": "w",
     "line": [
      "e3e5"
     ],
     "skill": "Passare da un piano all'altro",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: De5 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "r1r2nRR/8/k1pNp1p1/2PpPp2/pP1P4/2K3P1/1P3P2/8 b - - 6 62",
     "answer": "d8",
     "casaVuota": true,
     "skill": "Passare da un piano all'altro",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Td8.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Passare da un piano all'altro",
     "q": "A quale argomento corrisponde: «Un piano vale finché risponde alla posizione: quando il settore si chiude o la struttura cambia, va rivisto.»?",
     "opts": [
      "La coppia degli Alfieri",
      "Passare da un piano all'altro",
      "Alfiere buono e cattivo"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Passare da un piano all'altro»."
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
