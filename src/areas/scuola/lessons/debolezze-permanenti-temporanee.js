/* Unità «Debolezze permanenti e temporanee» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "debolezze-permanenti-temporanee",
 "livello": 5,
 "titolo": "Debolezze permanenti e temporanee",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqkb1r/ppp2ppp/2n5/3p4/3Pn3/3B1N2/PPP2PPP/RNBQK2R w KQkq - 2 7",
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
   "title": "Debolezze permanenti e temporanee",
   "type": "theory",
   "fen": "1r1q1rk1/ppp2ppp/2nB4/3p3b/3P4/2PBRN1P/P1P2PP1/R2Q2K1 b - - 0 14",
   "orient": "b",
   "arrows": [
    [
     "d8",
     "d6"
    ]
   ],
   "hl": [
    "d6"
   ],
   "html": "<p>Una debolezza conta solo se l&#39;avversario può attaccarla o usarla. Le debolezze di pedone tendono a essere durature, perché un pedone non torna indietro: un isolato, un arretrato o una casa senza protezione di pedoni possono restare anche dopo gli scambi di pezzi. Non sono immutabili: una rottura, uno scambio di pedoni o una trasformazione della struttura possono eliminarle o ridurne l&#39;importanza.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "1r2r2k/ppp3pp/2nq1p2/7b/2BP4/2P1RN1P/P4PP1/1R1Q2K1 w - - 1 19",
   "orient": "w",
   "arrows": [
    [
     "f3",
     "g5"
    ]
   ],
   "hl": [
    "g5"
   ],
   "html": "<p>Altre sono temporanee: un pezzo mal piazzato, un Re non ancora arroccato, una coordinazione incompleta. Spariscono in poche mosse se l&#39;avversario ha tempo. Ne deriva una regola pratica: una debolezza temporanea richiede azione prima che l&#39;avversario la corregga; una duratura consente di preparare l&#39;attacco. Non significa perdere tempo: bisogna controllare che l&#39;avversario non possa liberarsi.</p><div class=\"callout\">Le debolezze di pedone durano; quelle dei pezzi si correggono in poche mosse: le prime si preparano, le seconde si sfruttano subito.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqkb1r/ppp2ppp/2n5/3p4/3Pn3/3B1N2/PPP2PPP/RNBQK2R w KQkq - 2 7",
   "answer": "g1",
   "casaVuota": true,
   "skill": "Debolezze permanenti e temporanee",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>debolezze permanenti e temporanee</b>.</p>",
   "ok": "Esatto: O-O.",
   "hint": "Le debolezze di pedone durano; quelle dei pezzi si correggono in poche mosse: le prime si preparano, le seconde si sfruttano subito."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "1r1q1rk1/ppp2ppp/2nB4/3p3b/3P4/2PBRN1P/P1P2PP1/R2Q2K1 b - - 0 14",
   "orient": "b",
   "line": [
    "d8d6"
   ],
   "alternative": [
    "c7d6"
   ],
   "skill": "Debolezze permanenti e temporanee",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: debolezze permanenti e temporanee."
   ],
   "hintSq": "d8",
   "ok": "Esatto: Dxd6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "1r2r2k/ppp3pp/2nq1p2/7b/2BP4/2P1RN1P/P4PP1/1R1Q2K1 w - - 1 19",
   "orient": "w",
   "line": [
    "f3g5"
   ],
   "alternative": [
    "e3e8"
   ],
   "skill": "Debolezze permanenti e temporanee",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f3",
   "ok": "Esatto: Cg5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "5r1k/ppp3pp/2nq1p2/8/2BP4/2P4P/P4PP1/1R1Q2K1 b - - 2 23",
   "orient": "b",
   "arrows": [
    [
     "c6",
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
   "start": "1r3rk1/ppp3pp/2nq1p2/7b/2BP4/4RN1P/P1P2PP1/1R1Q2K1 b - - 0 17",
   "meta": "Svidler – Motylev, 2009. Una partita che mostra bene il tema «Debolezze permanenti e temporanee»: le debolezze di pedone durano; quelle dei pezzi si correggono in poche mosse: le prime si preparano, le seconde si sfruttano subito.",
   "moves": [
    "Kh8",
    "c3",
    "Rfe8",
    "Ng5",
    "Bg6",
    "Rxe8+",
    "Rxe8",
    "Nf7+"
   ],
   "note": {
    "4": "Una scelta tipica del tema «debolezze permanenti e temporanee»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "5r1k/ppp3pp/2nq1p2/8/2BP4/2P4P/P4PP1/1R1Q2K1 b - - 2 23",
   "orient": "b",
   "line": [
    "c6a5"
   ],
   "alternative": [
    "b7b6"
   ],
   "skill": "Debolezze permanenti e temporanee",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "c6",
   "ok": "Esatto: Ca5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Debolezze permanenti e temporanee",
     "q": "Quale frase descrive «Debolezze permanenti e temporanee»?",
     "opts": [
      "Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo.",
      "Un pedone spinto in territorio nemico che non si riesce a eliminare: vale per le case che controlla.",
      "Le debolezze di pedone durano; quelle dei pezzi si correggono in poche mosse: le prime si preparano, le seconde si sfruttano subito."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Debolezze permanenti e temporanee»: le debolezze di pedone durano; quelle dei pezzi si correggono in poche mosse: le prime si preparano, le seconde si sfruttano subito."
    },
    {
     "type": "play",
     "fen": "5r2/ppp3kp/3q1pp1/n7/3P3P/2PB4/P3QPP1/1R4K1 b - - 0 26",
     "orient": "b",
     "line": [
      "f8f7"
     ],
     "alternative": [
      "b7b6"
     ],
     "skill": "Debolezze permanenti e temporanee",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Tf7 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "6q1/p1p3k1/1pn3p1/8/2BP3Q/2P4R/P4PPK/4r3 b - - 8 38",
     "answer": "c4",
     "casaVuota": false,
     "skill": "Debolezze permanenti e temporanee",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Dxc4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Debolezze permanenti e temporanee",
     "q": "A quale argomento corrisponde: «Le debolezze di pedone durano; quelle dei pezzi si correggono in poche mosse: le prime si preparano, le seconde si sfruttano subito.»?",
     "opts": [
      "Le catene di pedoni",
      "Le isole di pedoni",
      "Debolezze permanenti e temporanee"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Debolezze permanenti e temporanee»."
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
