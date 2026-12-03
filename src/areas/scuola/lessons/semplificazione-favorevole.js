/* Unità «La semplificazione favorevole» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "semplificazione-favorevole",
 "livello": 5,
 "titolo": "La semplificazione favorevole",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqk2r/pp2p1bp/2n3p1/3p1p2/3PnB2/2PB1N1P/PP1N1PP1/R2QK2R w KQkq f6 0 10",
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
   "title": "La semplificazione favorevole",
   "type": "theory",
   "fen": "r1b2rk1/ppq1p2p/6p1/3pP3/5p2/2PB3P/PP1Q1PP1/3R1RK1 w - - 2 16",
   "orient": "w",
   "arrows": [
    [
     "f1",
     "e1"
    ]
   ],
   "hl": [
    "e1"
   ],
   "html": "<p>Semplificare significa scambiare pezzi per arrivare a una posizione più adatta a noi. Il criterio non è quanti pezzi restano, ma quali: l&#39;attività dei Re, i passati, le debolezze che non si possono più difendere e i pezzi sopravvissuti. Una semplificazione è buona se la posizione che ne esce è migliore di quella di partenza.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1b2rk1/ppq4p/4p1p1/3pP3/1PP2p2/7P/P2QBPP1/2R1R1K1 b - - 0 20",
   "orient": "b",
   "arrows": [
    [
     "c7",
     "e5"
    ]
   ],
   "hl": [
    "e5"
   ],
   "html": "<p>Ci sono situazioni tipiche. Con pedoni passati o avanzati, lo scambio delle Donne toglie il controgioco all&#39;avversario. Contro un pedone isolato, lo scambio dei pezzi leggeri toglie l&#39;attività che lo compensa. E scambiare l&#39;ultimo pezzo per entrare in un finale di soli pedoni è corretto solo se calcolato fino in fondo, perché quel finale non ammette correzioni.</p><div class=\"callout\">Si scambia per arrivare a una posizione migliore: il criterio non è quanti pezzi restano, ma quali.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/pp2p1bp/2n3p1/3p1p2/3PnB2/2PB1N1P/PP1N1PP1/R2QK2R w KQkq f6 0 10",
   "answer": "g1",
   "casaVuota": true,
   "skill": "La semplificazione favorevole",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>la semplificazione favorevole</b>.</p>",
   "ok": "Esatto: O-O.",
   "hint": "Si scambia per arrivare a una posizione migliore: il criterio non è quanti pezzi restano, ma quali."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1b2rk1/ppq1p2p/6p1/3pP3/5p2/2PB3P/PP1Q1PP1/3R1RK1 w - - 2 16",
   "orient": "w",
   "line": [
    "f1e1"
   ],
   "alternative": [
    "d3e2",
    "d3b5"
   ],
   "skill": "La semplificazione favorevole",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: la semplificazione favorevole."
   ],
   "hintSq": "f1",
   "ok": "Esatto: Tfe1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1b2rk1/ppq4p/4p1p1/3pP3/1PP2p2/7P/P2QBPP1/2R1R1K1 b - - 0 20",
   "orient": "b",
   "line": [
    "c7e5"
   ],
   "skill": "La semplificazione favorevole",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "c7",
   "ok": "Esatto: Dxe5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r2r2k1/pp1b3p/4p1p1/2qP4/1P3p2/5B1P/P4PP1/2R1R1K1 w - - 0 25",
   "orient": "w",
   "arrows": [
    [
     "b4",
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
   "start": "r1b2rk1/pp5p/4p1p1/q2pP3/5p2/2P4P/PP1QBPP1/2R1R1K1 w - - 4 19",
   "meta": "Lasker – Tartakower, 1923. Una partita che mostra bene il tema «La semplificazione favorevole»: si scambia per arrivare a una posizione migliore: il criterio non è quanti pezzi restano, ma quali.",
   "moves": [
    "b4",
    "Qc7",
    "c4",
    "Qxe5",
    "cxd5",
    "Qd6",
    "Bf3",
    "Rd8"
   ],
   "note": {
    "4": "Una scelta tipica del tema «la semplificazione favorevole»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r2r2k1/pp1b3p/4p1p1/2qP4/1P3p2/5B1P/P4PP1/2R1R1K1 w - - 0 25",
   "orient": "w",
   "line": [
    "b4c5"
   ],
   "skill": "La semplificazione favorevole",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "b4",
   "ok": "Esatto: bxc5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "La semplificazione favorevole",
     "q": "Quale frase descrive «La semplificazione favorevole»?",
     "opts": [
      "L'attacco di minoranza e le idee centrali dalla struttura più frequente delle partite di Donna.",
      "Si scambia per arrivare a una posizione migliore: il criterio non è quanti pezzi restano, ma quali.",
      "Case che l'avversario non può più controllare coi pedoni, dove un pezzo si installa in modo stabile."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «La semplificazione favorevole»: si scambia per arrivare a una posizione migliore: il criterio non è quanti pezzi restano, ma quali."
    },
    {
     "type": "play",
     "fen": "2rrb1k1/p6p/2P1p1p1/8/5p2/5B1P/P4PP1/2R1R1K1 w - - 1 28",
     "orient": "w",
     "line": [
      "c6c7"
     ],
     "skill": "La semplificazione favorevole",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: c7 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "2r5/2Pk3p/8/2r3p1/5p2/7P/P4PP1/2R3K1 w - - 0 37",
     "answer": "c5",
     "casaVuota": false,
     "skill": "La semplificazione favorevole",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Txc5.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "La semplificazione favorevole",
     "q": "A quale argomento corrisponde: «Si scambia per arrivare a una posizione migliore: il criterio non è quanti pezzi restano, ma quali.»?",
     "opts": [
      "Il pedone isolato",
      "La semplificazione favorevole",
      "Colonne aperte"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «La semplificazione favorevole»."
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
