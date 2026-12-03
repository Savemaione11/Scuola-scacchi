/* Unità «La morsa Maróczy» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "morsa-maroczy",
 "livello": 5,
 "titolo": "La morsa Maróczy",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqk2r/pp1pppbp/2n2np1/8/2PN4/6P1/PP2PPBP/RNBQK2R w KQkq - 1 7",
  "orient": "w",
  "arrows": [
   [
    "b1",
    "c3"
   ]
  ],
  "hl": [
   "c3"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "La morsa Maróczy",
   "type": "theory",
   "fen": "r1bq1rk1/pp2ppbp/3p1np1/8/2PQ4/2N3P1/PP2PPBP/R1B2RK1 w - - 0 10",
   "orient": "w",
   "arrows": [
    [
     "d4",
     "d3"
    ]
   ],
   "hl": [
    "d3"
   ],
   "html": "<p>La morsa Maróczy si forma con i pedoni bianchi in c4 ed e4, di solito dopo lo scambio del pedone d del Bianco con il pedone c del Nero. I due pedoni controllano d5 e ostacolano la rottura liberatoria ...d5; il pedone c4 frena anche ...b5. È un vantaggio di spazio, ma non vince da solo: il Bianco deve migliorare i pezzi senza lasciare debolezze dietro ai pedoni.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "2rq1rk1/1p2ppbp/p2pb1p1/2n5/2P1PP2/1PN3P1/PB1Q2BP/R4RK1 w - - 1 16",
   "orient": "w",
   "arrows": [
    [
     "f4",
     "f5"
    ]
   ],
   "hl": [
    "f5"
   ],
   "html": "<p>Il Nero, con meno spazio, cerca scambi di pezzi per alleggerire la posizione e prepara una rottura, soprattutto ...b5 o ...f5. Con l&#39;Alfiere in g7, la lunga diagonale e la casa c5 per un Cavallo sono le sue risorse migliori.</p><div class=\"callout\">I pedoni bianchi in c4 ed e4 controllano d5 e frenano ...d5 e ...b5: vantaggio di spazio da trasformare con attenzione.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/pp1pppbp/2n2np1/8/2PN4/6P1/PP2PPBP/RNBQK2R w KQkq - 1 7",
   "answer": "c3",
   "casaVuota": true,
   "skill": "La morsa Maróczy",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>la morsa Maróczy</b>.</p>",
   "ok": "Esatto: Cc3.",
   "hint": "I pedoni bianchi in c4 ed e4 controllano d5 e frenano ...d5 e ...b5: vantaggio di spazio da trasformare con attenzione."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bq1rk1/pp2ppbp/3p1np1/8/2PQ4/2N3P1/PP2PPBP/R1B2RK1 w - - 0 10",
   "orient": "w",
   "line": [
    "d4d3"
   ],
   "alternative": [
    "b2b3",
    "c1g5"
   ],
   "skill": "La morsa Maróczy",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: la morsa Maróczy."
   ],
   "hintSq": "d4",
   "ok": "Esatto: Dd3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "2rq1rk1/1p2ppbp/p2pb1p1/2n5/2P1PP2/1PN3P1/PB1Q2BP/R4RK1 w - - 1 16",
   "orient": "w",
   "line": [
    "f4f5"
   ],
   "skill": "La morsa Maróczy",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f4",
   "ok": "Esatto: f5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "2rq1rk1/1p3pBp/p2p2p1/2nN1b2/2P5/1P4P1/P2Q2BP/R4RK1 b - - 0 20",
   "orient": "b",
   "arrows": [
    [
     "g8",
     "g7"
    ]
   ],
   "hl": [
    "g7"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r2q1rk1/1p1nppbp/p2pb1p1/8/2P1P3/1PN3P1/PB1Q1PBP/R4RK1 b - - 3 14",
   "meta": "Smyslov – Timman, 1981. Una partita che mostra bene il tema «La morsa Maróczy»: i pedoni bianchi in c4 ed e4 controllano d5 e frenano ...d5 e ...b5: vantaggio di spazio da trasformare con attenzione.",
   "moves": [
    "Nc5",
    "f4",
    "Rc8",
    "f5",
    "Bd7",
    "f6",
    "exf6",
    "Nd5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «la morsa Maróczy»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "2rq1rk1/1p3pBp/p2p2p1/2nN1b2/2P5/1P4P1/P2Q2BP/R4RK1 b - - 0 20",
   "orient": "b",
   "line": [
    "g8g7"
   ],
   "skill": "La morsa Maróczy",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "g8",
   "ok": "Esatto: Rxg7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "La morsa Maróczy",
     "q": "Quale frase descrive «La morsa Maróczy»?",
     "opts": [
      "Come occuparle con le Torri, raddoppiarle e penetrare alla settima traversa.",
      "Forza e debolezza del pedone di donna isolato: quando giocare per l'attacco e quando puntare al finale.",
      "I pedoni bianchi in c4 ed e4 controllano d5 e frenano ...d5 e ...b5: vantaggio di spazio da trasformare con attenzione."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «La morsa Maróczy»: i pedoni bianchi in c4 ed e4 controllano d5 e frenano ...d5 e ...b5: vantaggio di spazio da trasformare con attenzione."
    },
    {
     "type": "play",
     "fen": "2rq4/1p4kp/p2p1rp1/2n2bP1/2PQ4/1P6/P5BP/R4RK1 w - - 1 25",
     "orient": "w",
     "line": [
      "a1d1"
     ],
     "skill": "La morsa Maróczy",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Tad1 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "2r5/7p/3R1kp1/1pn2b2/8/1P6/P5BP/5RK1 b - - 0 29",
     "answer": "e6",
     "casaVuota": true,
     "skill": "La morsa Maróczy",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Ce6.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "La morsa Maróczy",
     "q": "A quale argomento corrisponde: «I pedoni bianchi in c4 ed e4 controllano d5 e frenano ...d5 e ...b5: vantaggio di spazio da trasformare con attenzione.»?",
     "opts": [
      "Valutare una posizione",
      "Il blocco del pedone passato",
      "La morsa Maróczy"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «La morsa Maróczy»."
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
