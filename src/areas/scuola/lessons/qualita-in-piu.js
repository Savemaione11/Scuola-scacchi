/* Unità «La qualità in più» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "qualita-in-piu",
 "livello": 5,
 "titolo": "La qualità in più",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rn1qkb1r/p2p1ppp/1p2p3/2p1P3/2P3n1/2NB1Q1P/PP1P1PP1/R1B1K2R b KQkq - 0 8",
  "orient": "b",
  "arrows": [
   [
    "g4",
    "e5"
   ]
  ],
  "hl": [
   "e5"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "La qualità in più",
   "type": "theory",
   "fen": "Qn1qkb1r/p2p1ppp/1p2p3/2p5/2P2n2/2N4P/PP1P1PP1/R1B2K1R b k - 3 11",
   "orient": "b",
   "arrows": [
    [
     "b8",
     "c6"
    ]
   ],
   "hl": [
    "c6"
   ],
   "html": "<p>Avere la qualità in più significa una Torre dove l&#39;avversario ha un pezzo leggero. Vale circa due pedoni in più, ma solo se la Torre trova linee aperte: in una posizione chiusa un Cavallo ben sostenuto o un Alfiere dominante possono eguagliarla.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "7r/2kp1pp1/ppn1pb2/2p4p/2P4P/PP5R/3PNPP1/1R3K2 b - - 4 20",
   "orient": "b",
   "arrows": [
    [
     "b6",
     "b5"
    ]
   ],
   "hl": [
    "b5"
   ],
   "html": "<p>Il piano è lungo e richiede pazienza. Prima si aprono linee con scambi di pedoni. Poi si scambia il pezzo leggero più fastidioso, perché meno pezzi restano più la differenza conta. Si attiva il Re, che nel finale aiuta le Torri a vincere pedoni. Infine si crea un passato che il pezzo leggero faticherà a fermare.</p><div class=\"callout\">Una Torre contro un pezzo leggero vale circa due pedoni, ma solo se trova linee aperte.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "rn1qkb1r/p2p1ppp/1p2p3/2p1P3/2P3n1/2NB1Q1P/PP1P1PP1/R1B1K2R b KQkq - 0 8",
   "answer": "e5",
   "casaVuota": false,
   "skill": "La qualità in più",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>la qualità in più</b>.</p>",
   "ok": "Esatto: Cxe5.",
   "hint": "Una Torre contro un pezzo leggero vale circa due pedoni, ma solo se trova linee aperte."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "Qn1qkb1r/p2p1ppp/1p2p3/2p5/2P2n2/2N4P/PP1P1PP1/R1B2K1R b k - 3 11",
   "orient": "b",
   "line": [
    "b8c6"
   ],
   "skill": "La qualità in più",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: la qualità in più."
   ],
   "hintSq": "b8",
   "ok": "Esatto: Cc6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "7r/2kp1pp1/ppn1pb2/2p4p/2P4P/PP5R/3PNPP1/1R3K2 b - - 4 20",
   "orient": "b",
   "line": [
    "b6b5"
   ],
   "alternative": [
    "h8b8",
    "h8a8"
   ],
   "skill": "La qualità in più",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "b6",
   "ok": "Esatto: b5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r7/2kp1pp1/2n1p3/1pp4p/3bN2P/PP5R/3P1PP1/2R2K2 w - - 4 25",
   "orient": "w",
   "arrows": [
    [
     "e4",
     "c5"
    ]
   ],
   "hl": [
    "c5"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "7r/2kpbpp1/ppn1p3/2p4p/2P4P/PPN4R/3P1PP1/3R1K2 w - - 1 19",
   "meta": "Korchnoi – Polugaevsky, 1977. Una partita che mostra bene il tema «La qualità in più»: una Torre contro un pezzo leggero vale circa due pedoni, ma solo se trova linee aperte.",
   "moves": [
    "Ne2",
    "Bf6",
    "Rb1",
    "b5",
    "Nc3",
    "Rb8",
    "cxb5",
    "axb5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «la qualità in più»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r7/2kp1pp1/2n1p3/1pp4p/3bN2P/PP5R/3P1PP1/2R2K2 w - - 4 25",
   "orient": "w",
   "line": [
    "e4c5"
   ],
   "skill": "La qualità in più",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "e4",
   "ok": "Esatto: Cxc5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "La qualità in più",
     "q": "Quale frase descrive «La qualità in più»?",
     "opts": [
      "Forza e debolezza del pedone di donna isolato: quando giocare per l'attacco e quando puntare al finale.",
      "Una Torre contro un pezzo leggero vale circa due pedoni, ma solo se trova linee aperte.",
      "Come occuparle con le Torri, raddoppiarle e penetrare alla settima traversa."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «La qualità in più»: una Torre contro un pezzo leggero vale circa due pedoni, ma solo se trova linee aperte."
    },
    {
     "type": "play",
     "fen": "8/2k2pp1/2np4/1pN1p2p/3b1P1P/rP1R4/3P2P1/2R2K2 w - - 0 28",
     "orient": "w",
     "line": [
      "c5e4"
     ],
     "skill": "La qualità in più",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Ce4 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "8/3k1Np1/3p1p2/1p2b2p/1n5P/rP3R2/3P2P1/2R2K2 b - - 1 32",
     "answer": "d4",
     "casaVuota": true,
     "skill": "La qualità in più",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Ad4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "La qualità in più",
     "q": "A quale argomento corrisponde: «Una Torre contro un pezzo leggero vale circa due pedoni, ma solo se trova linee aperte.»?",
     "opts": [
      "Il blocco del pedone passato",
      "La qualità in più",
      "Valutare una posizione"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «La qualità in più»."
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
