/* Unità «Le rotture centrali» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "rotture-centrali",
 "livello": 5,
 "titolo": "Le rotture centrali",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbqkb1r/pp3ppp/4p3/2p5/3PP3/2n2N2/PP3PPP/R1BQKB1R w KQkq - 0 7",
  "orient": "w",
  "arrows": [
   [
    "b2",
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
   "title": "Le rotture centrali",
   "type": "theory",
   "fen": "rnbqkb1r/pp3ppp/4p3/8/3PP3/5N2/P4PPP/R1BQKB1R b KQkq - 0 8",
   "orient": "b",
   "arrows": [
    [
     "f8",
     "b4"
    ]
   ],
   "hl": [
    "b4"
   ],
   "html": "<p>Una rottura centrale è l&#39;avanzata di un pedone centrale che urta la struttura avversaria per modificarla: può aprire una colonna o una diagonale, cacciare un pezzo difensore o lasciare un pedone avanzato che toglie case all&#39;avversario. Si distingue da una semplice avanzata perché provoca una risposta: l&#39;avversario deve catturare, avanzare o ritirare un pezzo.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "rnbq1rk1/pp3ppp/4p3/8/2BPP3/5N2/P2Q1PPP/R3K2R b KQ - 2 11",
   "orient": "b",
   "arrows": [
    [
     "b8",
     "d7"
    ]
   ],
   "hl": [
    "d7"
   ],
   "html": "<p>Va preparata. Prima di lanciarla i pezzi devono stare dietro, pronti a sfruttare le linee che si aprono, e va calcolata la risposta: con cosa cattura l&#39;avversario e quali case si liberano. Le rotture spesso vengono a catena: la prima devia un pedone avversario e la seconda scaccia il pezzo che quel pedone proteggeva.</p><div class=\"callout\">Un&#39;avanzata centrale che urta la struttura avversaria per cambiarla: va preparata e calcolata.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbqkb1r/pp3ppp/4p3/2p5/3PP3/2n2N2/PP3PPP/R1BQKB1R w KQkq - 0 7",
   "answer": "c3",
   "casaVuota": false,
   "skill": "Le rotture centrali",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>le rotture centrali</b>.</p>",
   "ok": "Esatto: bxc3.",
   "hint": "Un&#39;avanzata centrale che urta la struttura avversaria per cambiarla: va preparata e calcolata."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "rnbqkb1r/pp3ppp/4p3/8/3PP3/5N2/P4PPP/R1BQKB1R b KQkq - 0 8",
   "orient": "b",
   "line": [
    "f8b4"
   ],
   "alternative": [
    "b8c6"
   ],
   "skill": "Le rotture centrali",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: le rotture centrali."
   ],
   "hintSq": "f8",
   "ok": "Esatto: Ab4+ è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "rnbq1rk1/pp3ppp/4p3/8/2BPP3/5N2/P2Q1PPP/R3K2R b KQ - 2 11",
   "orient": "b",
   "line": [
    "b8d7"
   ],
   "alternative": [
    "b8c6",
    "a7a6"
   ],
   "skill": "Le rotture centrali",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "b8",
   "ok": "Esatto: Cd7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r1bq1rk1/p2n1ppp/1p2p3/8/2BPP3/5N2/P2Q1PPP/R4RK1 w - - 0 13",
   "orient": "w",
   "arrows": [
    [
     "a1",
     "d1"
    ]
   ],
   "hl": [
    "d1"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "rnbqk2r/pp3ppp/4p3/8/3PP3/5N2/P2b1PPP/R2QKB1R w KQkq - 0 10",
   "meta": "Keres – Fine, 1937. Una partita che mostra bene il tema «Le rotture centrali»: un'avanzata centrale che urta la struttura avversaria per cambiarla: va preparata e calcolata.",
   "moves": [
    "Qxd2",
    "O-O",
    "Bc4",
    "Nd7",
    "O-O",
    "b6",
    "Rad1",
    "Bb7"
   ],
   "note": {
    "4": "Una scelta tipica del tema «le rotture centrali»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r1bq1rk1/p2n1ppp/1p2p3/8/2BPP3/5N2/P2Q1PPP/R4RK1 w - - 0 13",
   "orient": "w",
   "line": [
    "a1d1"
   ],
   "alternative": [
    "d4d5",
    "f1e1"
   ],
   "skill": "Le rotture centrali",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "a1",
   "ok": "Esatto: Tad1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Le rotture centrali",
     "q": "Quale frase descrive «Le rotture centrali»?",
     "opts": [
      "Avere più pedoni dell'avversario su un'ala serve a creare un pedone passato: si avanza prima il candidato.",
      "Un gruppo di case dello stesso colore che nessun pedone controlla e che l'Alfiere di quel colore non difende più.",
      "Un'avanzata centrale che urta la struttura avversaria per cambiarla: va preparata e calcolata."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Le rotture centrali»: un'avanzata centrale che urta la struttura avversaria per cambiarla: va preparata e calcolata."
    },
    {
     "type": "play",
     "fen": "2rr2k1/1bq2ppp/5n2/p2p4/Pp2P2Q/1B2RN2/5PPP/4R1K1 w - - 0 22",
     "orient": "w",
     "line": [
      "e4e5"
     ],
     "alternative": [
      "f3d4"
     ],
     "skill": "Le rotture centrali",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: e5 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "2rr1k2/1b3ppQ/8/p3P3/Pp1p4/1B2R3/5PPP/2q1R1K1 w - - 0 28",
     "answer": "h8",
     "casaVuota": true,
     "skill": "Le rotture centrali",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Dh8+.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Le rotture centrali",
     "q": "A quale argomento corrisponde: «Un'avanzata centrale che urta la struttura avversaria per cambiarla: va preparata e calcolata.»?",
     "opts": [
      "Case deboli e avamposti",
      "La struttura Carlsbad",
      "Le rotture centrali"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Le rotture centrali»."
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
