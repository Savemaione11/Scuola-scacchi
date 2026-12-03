/* Unità «Il centro mobile» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "centro-mobile",
 "livello": 5,
 "titolo": "Il centro mobile",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqkb1r/1p1n1ppp/p3pn2/1BppN3/8/1P2P3/PBPP1PPP/RN1QK2R w KQkq - 0 7",
  "orient": "w",
  "arrows": [
   [
    "b5",
    "d7"
   ]
  ],
  "hl": [
   "d7"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Il centro mobile",
   "type": "theory",
   "fen": "r1bqkb1r/1p1N1ppp/p3p3/2pp4/8/1P2P3/PBPP1PPP/RN1QK2R b KQkq - 0 8",
   "orient": "b",
   "arrows": [
    [
     "c8",
     "d7"
    ]
   ],
   "hl": [
    "d7"
   ],
   "html": "<p>Un centro è mobile quando i suoi pedoni possono ancora avanzare senza essere bloccati dai pedoni avversari. La sua forza sta nella minaccia: ogni avanzata può cacciare un pezzo, aprire una diagonale a un Alfiere o dare una casa a un Cavallo. Finché non avanza, l&#39;avversario deve sorvegliarlo con i pezzi.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r2qkb1r/1p1b2pp/p3pp2/2pp4/8/1P2P3/PBPP1PPP/RN1Q1RK1 w kq - 0 10",
   "orient": "w",
   "arrows": [
    [
     "c2",
     "c4"
    ]
   ],
   "hl": [
    "c4"
   ],
   "html": "<p>Il tempismo è tutto. Un pedone che avanza smette di controllare le case ai lati e, se va troppo presto, può essere bloccato o isolato. Si avanza quando l&#39;avanzata guadagna qualcosa di concreto: un tempo contro un pezzo, una casa d&#39;appoggio per un altro pezzo o un passato.</p><div class=\"callout\">Un centro che può continuare ad avanzare senza essere bloccato: la forza sta nella minaccia, e il tempismo conta.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqkb1r/1p1n1ppp/p3pn2/1BppN3/8/1P2P3/PBPP1PPP/RN1QK2R w KQkq - 0 7",
   "answer": "d7",
   "casaVuota": false,
   "skill": "Il centro mobile",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il centro mobile</b>.</p>",
   "ok": "Esatto: Axd7+.",
   "hint": "Un centro che può continuare ad avanzare senza essere bloccato: la forza sta nella minaccia, e il tempismo conta."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bqkb1r/1p1N1ppp/p3p3/2pp4/8/1P2P3/PBPP1PPP/RN1QK2R b KQkq - 0 8",
   "orient": "b",
   "line": [
    "c8d7"
   ],
   "alternative": [
    "d8d7"
   ],
   "skill": "Il centro mobile",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il centro mobile."
   ],
   "hintSq": "c8",
   "ok": "Esatto: Axd7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r2qkb1r/1p1b2pp/p3pp2/2pp4/8/1P2P3/PBPP1PPP/RN1Q1RK1 w kq - 0 10",
   "orient": "w",
   "line": [
    "c2c4"
   ],
   "alternative": [
    "d1h5",
    "d2d4"
   ],
   "skill": "Il centro mobile",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "c2",
   "ok": "Esatto: c4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r2qk2r/1p1b3p/p2bppp1/2p4Q/2P5/4P3/PB1P1PPP/RN3RK1 w kq - 0 13",
   "orient": "w",
   "arrows": [
    [
     "h5",
     "h6"
    ]
   ],
   "hl": [
    "h6"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1bqkb1r/1p1N1ppp/p3p3/2pp4/8/1P2P3/PBPP1PPP/RN1QK2R b KQkq - 0 8",
   "meta": "Nimzowitsch – Michel, 1926. Una partita che mostra bene il tema «Il centro mobile»: un centro che può continuare ad avanzare senza essere bloccato: la forza sta nella minaccia, e il tempismo conta.",
   "moves": [
    "Bxd7",
    "O-O",
    "f6",
    "c4",
    "dxc4",
    "bxc4",
    "Bd6",
    "Qh5+"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il centro mobile»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r2qk2r/1p1b3p/p2bppp1/2p4Q/2P5/4P3/PB1P1PPP/RN3RK1 w kq - 0 13",
   "orient": "w",
   "line": [
    "h5h6"
   ],
   "alternative": [
    "h5e2",
    "h5f3"
   ],
   "skill": "Il centro mobile",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "h5",
   "ok": "Esatto: Dh6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il centro mobile",
     "q": "Quale frase descrive «Il centro mobile»?",
     "opts": [
      "Case che l'avversario non può più controllare coi pedoni, dove un pezzo si installa in modo stabile.",
      "L'attacco di minoranza e le idee centrali dalla struttura più frequente delle partite di Donna.",
      "Un centro che può continuare ad avanzare senza essere bloccato: la forza sta nella minaccia, e il tempismo conta."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Il centro mobile»: un centro che può continuare ad avanzare senza essere bloccato: la forza sta nella minaccia, e il tempismo conta."
    },
    {
     "type": "play",
     "fen": "r2qkb1r/1p1b3p/p3ppp1/2p5/2P5/4P2Q/PB1P1PPP/RN3RK1 b kq - 3 14",
     "orient": "b",
     "line": [
      "f8e7"
     ],
     "alternative": [
      "f8g7"
     ],
     "skill": "Il centro mobile",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Ae7 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "r4rk1/1pb1q2p/p1b3p1/2p1Pp2/P1P2P2/2N4Q/1B1P3P/R4RK1 w - - 1 22",
     "answer": "d5",
     "casaVuota": true,
     "skill": "Il centro mobile",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Cd5.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il centro mobile",
     "q": "A quale argomento corrisponde: «Un centro che può continuare ad avanzare senza essere bloccato: la forza sta nella minaccia, e il tempismo conta.»?",
     "opts": [
      "Colonne aperte",
      "Il pedone isolato",
      "Il centro mobile"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il centro mobile»."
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
