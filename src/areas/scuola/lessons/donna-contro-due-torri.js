/* Unità «Donna contro due Torri» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "donna-contro-due-torri",
 "livello": 5,
 "titolo": "Donna contro due Torri",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq - 0 7",
  "orient": "w",
  "arrows": [
   [
    "e2",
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
   "title": "Donna contro due Torri",
   "type": "theory",
   "fen": "rnbr2k1/ppb2pp1/2p4p/3Ppq2/4N3/P3P3/BP1N1PPP/1QR2RK1 w - - 1 19",
   "orient": "w",
   "arrows": [
    [
     "f1",
     "d1"
    ]
   ],
   "hl": [
    "d1"
   ],
   "html": "<p>Due Torri valgono un po&#39; più di una Donna (5+5 contro 9), ma l&#39;equilibrio lo decidono coordinazione e pedoni. Le Torri sono forti se lavorano insieme: raddoppiano su un bersaglio, si proteggono e spingono un passato. La Donna è forte se le Torri sono separate o non protette, perché può attaccarle con scacchi doppi, e se il Re avversario è esposto a scacchi perpetui.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r2br1k1/pp1R1pp1/2pn2qp/8/3R4/P3P1N1/BP3PPP/2Q3K1 b - - 2 29",
   "orient": "b",
   "arrows": [
    [
     "d8",
     "e7"
    ]
   ],
   "hl": [
    "e7"
   ],
   "html": "<p>Chi ha le Torri le tiene unite e porta il Re in un rifugio dove finiscono gli scacchi, poi avanza il passato con entrambe dietro. Chi ha la Donna cerca scacchi che vincano una Torre sciolta, attacca pedoni lontani e, se ne ha in più, li spinge: la Donna difende e attacca insieme.</p><div class=\"callout\">Due Torri valgono un po&#39; più della Donna, ma decidono coordinazione e pedoni.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnb1kb1r/pp3pp1/2p1pq1p/3p4/2PP4/2N2N2/PP2PPPP/R2QKB1R w KQkq - 0 7",
   "answer": "e3",
   "casaVuota": true,
   "skill": "Donna contro due Torri",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>Donna contro due Torri</b>.</p>",
   "ok": "Esatto: e3.",
   "hint": "Due Torri valgono un po&#39; più della Donna, ma decidono coordinazione e pedoni."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "rnbr2k1/ppb2pp1/2p4p/3Ppq2/4N3/P3P3/BP1N1PPP/1QR2RK1 w - - 1 19",
   "orient": "w",
   "line": [
    "f1d1"
   ],
   "alternative": [
    "d2f3",
    "b2b4"
   ],
   "skill": "Donna contro due Torri",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: Donna contro due Torri."
   ],
   "hintSq": "f1",
   "ok": "Esatto: Tfd1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r2br1k1/pp1R1pp1/2pn2qp/8/3R4/P3P1N1/BP3PPP/2Q3K1 b - - 2 29",
   "orient": "b",
   "line": [
    "d8e7"
   ],
   "skill": "Donna contro due Torri",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "d8",
   "ok": "Esatto: Ae7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "8/pp1rr1k1/2p3pp/2Q1b3/4N2P/PP2P1P1/5PK1/8 w - - 3 40",
   "orient": "w",
   "arrows": [
    [
     "c5",
     "a7"
    ]
   ],
   "hl": [
    "a7"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r2br1k1/pp1b1pp1/2p3qp/8/2R1n3/P3P1N1/BP3PPP/2QR2K1 w - - 0 28",
   "meta": "Petrosian – Geller, 1954. Una partita che mostra bene il tema «Donna contro due Torri»: due Torri valgono un po' più della Donna, ma decidono coordinazione e pedoni.",
   "moves": [
    "Rxd7",
    "Nd6",
    "Rd4",
    "Be7",
    "R4xd6",
    "Bxd6",
    "Bxf7+",
    "Qxf7"
   ],
   "note": {
    "4": "Una scelta tipica del tema «Donna contro due Torri»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "8/pp1rr1k1/2p3pp/2Q1b3/4N2P/PP2P1P1/5PK1/8 w - - 3 40",
   "orient": "w",
   "line": [
    "c5a7"
   ],
   "skill": "Donna contro due Torri",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "c5",
   "ok": "Esatto: Dxa7 è la scelta della partita. Il motore preferisce di poco g4."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Donna contro due Torri",
     "q": "Quale frase descrive «Donna contro due Torri»?",
     "opts": [
      "Avere più pedoni dell'avversario su un'ala serve a creare un pedone passato: si avanza prima il candidato.",
      "Un gruppo di case dello stesso colore che nessun pedone controlla e che l'Alfiere di quel colore non difende più.",
      "Due Torri valgono un po' più della Donna, ma decidono coordinazione e pedoni."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Donna contro due Torri»: due Torri valgono un po' più della Donna, ma decidono coordinazione e pedoni."
    },
    {
     "type": "play",
     "fen": "2Q5/1p2r1k1/2p4p/7P/PP3PK1/3r2P1/8/8 w - - 3 58",
     "orient": "w",
     "line": [
      "c8f5"
     ],
     "alternative": [
      "g4h4"
     ],
     "skill": "Donna contro due Torri",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Df5 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "4r3/1p4k1/2pr3p/1P3Q1P/P4P2/5KP1/8/8 b - - 0 71",
     "answer": "b5",
     "casaVuota": false,
     "skill": "Donna contro due Torri",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: cxb5.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Donna contro due Torri",
     "q": "A quale argomento corrisponde: «Due Torri valgono un po' più della Donna, ma decidono coordinazione e pedoni.»?",
     "opts": [
      "Case deboli e avamposti",
      "La struttura Carlsbad",
      "Donna contro due Torri"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Donna contro due Torri»."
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
