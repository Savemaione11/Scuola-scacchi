/* Unità «La tempesta di pedoni» (livello 6) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "tempesta-di-pedoni",
 "livello": 6,
 "titolo": "La tempesta di pedoni",
 "temi": [
  "middlegame",
  "exposedKing"
 ],
 "copertina": {
  "fen": "r1bqk2r/pp2bppp/2n1pn2/2pp4/8/3P1NP1/PPPNPPBP/R1BQ1RK1 w kq - 2 7",
  "orient": "w",
  "arrows": [
   [
    "e2",
    "e4"
   ]
  ],
  "hl": [
   "e4"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "La tempesta di pedoni",
   "type": "theory",
   "fen": "r3k2r/pbqnbpp1/2n1p2p/1pppP2P/8/3P1NP1/PPPNQPB1/R1B1R1K1 w kq - 0 13",
   "orient": "w",
   "arrows": [
    [
     "d2",
     "f1"
    ]
   ],
   "hl": [
    "f1"
   ],
   "html": "<p>La tempesta di pedoni è l&#39;avanzata di più pedoni insieme contro la posizione avversaria. Non avanzano per guadagnare spazio ma per forzare il contatto: cacciare un pezzo difensore, fissare un pedone come bersaglio o aprire una colonna. Prima di lanciarla si immagina la struttura che resterà dopo gli scambi, che è ciò che conta davvero.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "1r5r/pbk1bpp1/1nn1p2p/3pP2P/2pP4/2P2NPB/P1NB1P2/1R2RK2 b - - 6 23",
   "orient": "b",
   "arrows": [
    [
     "b7",
     "c8"
    ]
   ],
   "hl": [
    "c8"
   ],
   "html": "<p>I pedoni che avanzano lasciano case dietro di sé, e una tempesta senza pezzi a sostenerla si ferma. Anche nel finale una maggioranza che avanza unita, con il Re e i pezzi dietro, è una tempesta: prima o poi crea un passato.</p><div class=\"callout\">Più pedoni avanzano insieme per forzare il contatto: aprire una colonna, cacciare un difensore, fissare un bersaglio.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/pp2bppp/2n1pn2/2pp4/8/3P1NP1/PPPNPPBP/R1BQ1RK1 w kq - 2 7",
   "answer": "e4",
   "casaVuota": true,
   "skill": "La tempesta di pedoni",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>la tempesta di pedoni</b>.</p>",
   "ok": "Esatto: e4.",
   "hint": "Più pedoni avanzano insieme per forzare il contatto: aprire una colonna, cacciare un difensore, fissare un bersaglio."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r3k2r/pbqnbpp1/2n1p2p/1pppP2P/8/3P1NP1/PPPNQPB1/R1B1R1K1 w kq - 0 13",
   "orient": "w",
   "line": [
    "d2f1"
   ],
   "alternative": [
    "a2a4",
    "c2c3"
   ],
   "skill": "La tempesta di pedoni",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: la tempesta di pedoni."
   ],
   "hintSq": "d2",
   "ok": "Esatto: Cf1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "1r5r/pbk1bpp1/1nn1p2p/3pP2P/2pP4/2P2NPB/P1NB1P2/1R2RK2 b - - 6 23",
   "orient": "b",
   "line": [
    "b7c8"
   ],
   "alternative": [
    "b6a4",
    "b7a6"
   ],
   "skill": "La tempesta di pedoni",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "b7",
   "ok": "Esatto: Ac8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "7r/2kbb3/p1n1p1p1/1r1pP2p/n1pP1P2/2P1N1PB/P2BN1K1/1R2R3 w - - 2 31",
   "orient": "w",
   "arrows": [
    [
     "b1",
     "b5"
    ]
   ],
   "hl": [
    "b5"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "1r5r/pb1kbpp1/1nn1p2p/3pP2P/2pP4/2P2NP1/P1NB1PB1/1R2R1K1 w - - 3 22",
   "meta": "Sullivan – Ivanchuk, 1986. Una partita che mostra bene il tema «La tempesta di pedoni»: più pedoni avanzano insieme per forzare il contatto: aprire una colonna, cacciare un difensore, fissare un bersaglio.",
   "moves": [
    "Bh3",
    "Kc7",
    "Kf1",
    "Bc8",
    "Ng1",
    "Bd7",
    "Ne2",
    "Na4"
   ],
   "note": {
    "4": "Una scelta tipica del tema «la tempesta di pedoni»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "7r/2kbb3/p1n1p1p1/1r1pP2p/n1pP1P2/2P1N1PB/P2BN1K1/1R2R3 w - - 2 31",
   "orient": "w",
   "line": [
    "b1b5"
   ],
   "alternative": [
    "g3g4"
   ],
   "skill": "La tempesta di pedoni",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "b1",
   "ok": "Esatto: Txb5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "La tempesta di pedoni",
     "q": "Quale frase descrive «La tempesta di pedoni»?",
     "opts": [
      "Più pedoni avanzano insieme per forzare il contatto: aprire una colonna, cacciare un difensore, fissare un bersaglio.",
      "Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo.",
      "Un pedone spinto in territorio nemico che non si riesce a eliminare: vale per le case che controlla."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «La tempesta di pedoni»: più pedoni avanzano insieme per forzare il contatto: aprire una colonna, cacciare un difensore, fissare un bersaglio."
    },
    {
     "type": "play",
     "fen": "r7/2kPb3/3n2p1/1p1p3p/n1pP1P2/2P3PB/P2B2K1/1RN5 b - - 0 38",
     "orient": "b",
     "line": [
      "d6e4"
     ],
     "skill": "La tempesta di pedoni",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Ce4 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "8/2kP4/6p1/1p1p3p/2pP1P2/6PB/r3n3/4RK2 b - - 7 47",
     "answer": "g3",
     "casaVuota": false,
     "skill": "La tempesta di pedoni",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Cxg3+.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "La tempesta di pedoni",
     "q": "A quale argomento corrisponde: «Più pedoni avanzano insieme per forzare il contatto: aprire una colonna, cacciare un difensore, fissare un bersaglio.»?",
     "opts": [
      "La tempesta di pedoni",
      "Le catene di pedoni",
      "Le isole di pedoni"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «La tempesta di pedoni»."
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
