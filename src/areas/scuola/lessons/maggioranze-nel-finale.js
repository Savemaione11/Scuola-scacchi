/* Unità «Le maggioranze di pedoni nel finale» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "maggioranze-nel-finale",
 "livello": 5,
 "titolo": "Le maggioranze di pedoni nel finale",
 "temi": [
  "endgame"
 ],
 "copertina": {
  "fen": "8/p1p4p/5p2/2p5/P1PkP1bP/1P1p2P1/3N2K1/8 w - - 0 34",
  "orient": "w",
  "arrows": [
   [
    "g2",
    "f2"
   ]
  ],
  "hl": [
   "f2"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Le maggioranze di pedoni nel finale",
   "type": "theory",
   "fen": "8/7p/p1p2p2/P1p5/2P1k1bP/1P1p2P1/5K2/1N6 w - - 0 37",
   "orient": "w",
   "arrows": [
    [
     "f2",
     "e1"
    ]
   ],
   "hl": [
    "e1"
   ],
   "html": "<p>Una maggioranza è un numero maggiore di pedoni su un&#39;ala. Il suo valore è che, ben guidata, produce alla fine un passato: ogni scambio su quell&#39;ala avvicina il momento in cui l&#39;ultimo pedone non ha più nessuno davanti. Per questo i pedoni della maggioranza devono poter avanzare insieme, con il Re o i pezzi a sostenerli, senza lasciare case deboli alle spalle.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "8/7p/p1p2p2/P1p5/2P1k2P/1P1p2P1/3Nb3/4K3 b - - 3 38",
   "orient": "b",
   "arrows": [
    [
     "e4",
     "e3"
    ]
   ],
   "hl": [
    "e3"
   ],
   "html": "<p>I pedoni doppiati non annullano una maggioranza: si possono trasformare con gli scambi o impiegare per difendere un passato. E non sempre vince chi ottiene per primo un passato: contano la distanza dalla casa di promozione, l&#39;attività del Re e la forza dei pezzi rimasti.</p><div class=\"callout\">Ben guidata, una maggioranza produce un passato: i pedoni avanzano insieme, con il Re o i pezzi a sostenerli.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "8/p1p4p/5p2/2p5/P1PkP1bP/1P1p2P1/3N2K1/8 w - - 0 34",
   "answer": "f2",
   "casaVuota": true,
   "skill": "Le maggioranze di pedoni nel finale",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>le maggioranze di pedoni nel finale</b>.</p>",
   "ok": "Esatto: Rf2.",
   "hint": "Ben guidata, una maggioranza produce un passato: i pedoni avanzano insieme, con il Re o i pezzi a sostenerli."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "8/7p/p1p2p2/P1p5/2P1k1bP/1P1p2P1/5K2/1N6 w - - 0 37",
   "orient": "w",
   "line": [
    "f2e1"
   ],
   "alternative": [
    "f2f1"
   ],
   "skill": "Le maggioranze di pedoni nel finale",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: le maggioranze di pedoni nel finale."
   ],
   "hintSq": "f2",
   "ok": "Esatto: Re1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "8/7p/p1p2p2/P1p5/2P1k2P/1P1p2P1/3Nb3/4K3 b - - 3 38",
   "orient": "b",
   "line": [
    "e4e3"
   ],
   "alternative": [
    "e4d4"
   ],
   "skill": "Le maggioranze di pedoni nel finale",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "e4",
   "ok": "Esatto: Re3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "8/7p/p1p5/P1p2p2/2P4P/1P1pk1P1/4b3/1N2K3 w - - 0 40",
   "orient": "w",
   "arrows": [
    [
     "b1",
     "d2"
    ]
   ],
   "hl": [
    "d2"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "8/7p/p1p2p2/P1p5/2P1k1bP/1P1p2P1/5K2/1N6 w - - 0 37",
   "meta": "Marshall – Lasker, 1907. Una partita che mostra bene il tema «Le maggioranze di pedoni nel finale»: ben guidata, una maggioranza produce un passato: i pedoni avanzano insieme, con il Re o i pezzi a sostenerli.",
   "moves": [
    "Ke1",
    "Be2",
    "Nd2+",
    "Ke3",
    "Nb1",
    "f5",
    "Nd2",
    "h5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «le maggioranze di pedoni nel finale»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "8/7p/p1p5/P1p2p2/2P4P/1P1pk1P1/4b3/1N2K3 w - - 0 40",
   "orient": "w",
   "line": [
    "b1d2"
   ],
   "skill": "Le maggioranze di pedoni nel finale",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "b1",
   "ok": "Esatto: Cd2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Le maggioranze di pedoni nel finale",
     "q": "Quale frase descrive «Le maggioranze di pedoni nel finale»?",
     "opts": [
      "Posizioni di Vancura e di Tarrasch, la terza traversa e le principali eccezioni da sapere a memoria.",
      "Il Cavallo prevale con case forti, bersagli vicini e pedoni nemici fissi sul colore dell'Alfiere; l'Alfiere preferisce posizioni aperte.",
      "Ben guidata, una maggioranza produce un passato: i pedoni avanzano insieme, con il Re o i pezzi a sostenerli."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Le maggioranze di pedoni nel finale»: ben guidata, una maggioranza produce un passato: i pedoni avanzano insieme, con il Re o i pezzi a sostenerli."
    },
    {
     "type": "play",
     "fen": "8/8/p1p5/P1p2p1p/2P4P/1PNp2k1/4b3/4K3 w - - 0 43",
     "orient": "w",
     "line": [
      "c3a4"
     ],
     "skill": "Le maggioranze di pedoni nel finale",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Ca4 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "8/8/p1p5/P6p/2P1Nk1P/1P1p1p2/4b3/4K3 w - - 2 46",
     "answer": "d6",
     "casaVuota": true,
     "skill": "Le maggioranze di pedoni nel finale",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Cd6.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Le maggioranze di pedoni nel finale",
     "q": "A quale argomento corrisponde: «Ben guidata, una maggioranza produce un passato: i pedoni avanzano insieme, con il Re o i pezzi a sostenerli.»?",
     "opts": [
      "Finali teorici e tablebase",
      "Finali di Torre teorici",
      "Le maggioranze di pedoni nel finale"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Le maggioranze di pedoni nel finale»."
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
