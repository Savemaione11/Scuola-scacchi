/* Unità «Aprire o chiudere la posizione» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "aprire-o-chiudere",
 "livello": 5,
 "titolo": "Aprire o chiudere la posizione",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqk2r/pp2ppbp/2np1np1/2p5/4P3/2NP2P1/PPP1NPBP/R1BQK2R w KQkq - 1 7",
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
   "title": "Aprire o chiudere la posizione",
   "type": "theory",
   "fen": "2r1r1k1/1p1bppbp/p1np1np1/q1p5/4P3/2PPB1PP/PP1QNPB1/R2N1RK1 w - - 1 13",
   "orient": "w",
   "arrows": [
    [
     "g3",
     "g4"
    ]
   ],
   "hl": [
    "g4"
   ],
   "html": "<p>Aprire o chiudere la posizione significa decidere quali pezzi potranno agire dopo. Aprire le linee favorisce chi ha i pezzi pronti a usarle; chiudere dà tempo per riorganizzarsi e fissa i pedoni, ma l&#39;avversario può cercare un altro punto di contatto e aprire in un altro settore.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "2rrbbk1/3npp1p/p1np1Pp1/q1p3P1/4PN2/2PPB2P/P2Q1NB1/R4RK1 b - - 0 20",
   "orient": "b",
   "arrows": [
    [
     "e7",
     "e6"
    ]
   ],
   "hl": [
    "e6"
   ],
   "html": "<p>Prima di scambiare o avanzare un pedone si immagina la posizione dopo tutte le catture: quale colonna si libera, quale diagonale si sgombera e chi arriva per primo alle case d&#39;entrata. Una linea aperta non vale nulla in sé: vale quanto i pezzi che possono occuparla.</p><div class=\"callout\">Si decide quali pezzi potranno agire dopo: aprire favorisce chi ha i pezzi pronti, chiudere dà tempo per riorganizzarsi.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/pp2ppbp/2np1np1/2p5/4P3/2NP2P1/PPP1NPBP/R1BQK2R w KQkq - 1 7",
   "answer": "g1",
   "casaVuota": true,
   "skill": "Aprire o chiudere la posizione",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>aprire o chiudere la posizione</b>.</p>",
   "ok": "Esatto: O-O.",
   "hint": "Si decide quali pezzi potranno agire dopo: aprire favorisce chi ha i pezzi pronti, chiudere dà tempo per riorganizzarsi."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "2r1r1k1/1p1bppbp/p1np1np1/q1p5/4P3/2PPB1PP/PP1QNPB1/R2N1RK1 w - - 1 13",
   "orient": "w",
   "line": [
    "g3g4"
   ],
   "skill": "Aprire o chiudere la posizione",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: aprire o chiudere la posizione."
   ],
   "hintSq": "g3",
   "ok": "Esatto: g4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "2rrbbk1/3npp1p/p1np1Pp1/q1p3P1/4PN2/2PPB2P/P2Q1NB1/R4RK1 b - - 0 20",
   "orient": "b",
   "line": [
    "e7e6"
   ],
   "skill": "Aprire o chiudere la posizione",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "e7",
   "ok": "Esatto: e6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "3rbbk1/5p2/prnppPp1/q1p1n1P1/4PN2/2PPB3/P2Q2B1/R2N1RK1 w - - 2 25",
   "orient": "w",
   "arrows": [
    [
     "d2",
     "f2"
    ]
   ],
   "hl": [
    "f2"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "2rrbbk1/3npp1p/p1np1Pp1/q1p3P1/1p2PN2/2PPB2P/PP1Q2B1/R2N1RK1 w - - 1 19",
   "meta": "Capablanca – Ilyin-Genevsky, 1925. Una partita che mostra bene il tema «Aprire o chiudere la posizione»: si decide quali pezzi potranno agire dopo: aprire favorisce chi ha i pezzi pronti, chiudere dà tempo per riorganizzarsi.",
   "moves": [
    "Nf2",
    "bxc3",
    "bxc3",
    "e6",
    "h4",
    "Rb8",
    "h5",
    "Rb6"
   ],
   "note": {
    "4": "Una scelta tipica del tema «aprire o chiudere la posizione»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "3rbbk1/5p2/prnppPp1/q1p1n1P1/4PN2/2PPB3/P2Q2B1/R2N1RK1 w - - 2 25",
   "orient": "w",
   "line": [
    "d2f2"
   ],
   "alternative": [
    "d2e2"
   ],
   "skill": "Aprire o chiudere la posizione",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "d2",
   "ok": "Esatto: Df2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Aprire o chiudere la posizione",
     "q": "Quale frase descrive «Aprire o chiudere la posizione»?",
     "opts": [
      "L'attacco di minoranza e le idee centrali dalla struttura più frequente delle partite di Donna.",
      "Si decide quali pezzi potranno agire dopo: aprire favorisce chi ha i pezzi pronti, chiudere dà tempo per riorganizzarsi.",
      "Case che l'avversario non può più controllare coi pedoni, dove un pezzo si installa in modo stabile."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Aprire o chiudere la posizione»: si decide quali pezzi potranno agire dopo: aprire favorisce chi ha i pezzi pronti, chiudere dà tempo per riorganizzarsi."
    },
    {
     "type": "play",
     "fen": "3rbbk1/5p2/pr1ppPp1/2p1P1P1/4PN1Q/2q1N3/P5B1/R4RK1 b - - 0 29",
     "orient": "b",
     "line": [
      "c3e3"
     ],
     "skill": "Aprire o chiudere la posizione",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Dxe3+ è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "4bbk1/5p2/p3pPp1/2p3P1/4P3/4QB2/Pr1r4/R6K b - - 2 35",
     "answer": "c4",
     "casaVuota": true,
     "skill": "Aprire o chiudere la posizione",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: c4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Aprire o chiudere la posizione",
     "q": "A quale argomento corrisponde: «Si decide quali pezzi potranno agire dopo: aprire favorisce chi ha i pezzi pronti, chiudere dà tempo per riorganizzarsi.»?",
     "opts": [
      "Il pedone isolato",
      "Aprire o chiudere la posizione",
      "Colonne aperte"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Aprire o chiudere la posizione»."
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
