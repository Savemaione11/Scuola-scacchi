/* Unità «La sicurezza del Re» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "sicurezza-del-re",
 "livello": 5,
 "titolo": "La sicurezza del Re",
 "temi": [
  "middlegame",
  "exposedKing"
 ],
 "copertina": {
  "fen": "r2qkb1r/pp2pppp/2n2n2/3p4/2PP2b1/2N2N2/PP3PPP/R1BQKB1R w KQkq - 5 7",
  "orient": "w",
  "arrows": [
   [
    "c4",
    "d5"
   ]
  ],
  "hl": [
   "d5"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "La sicurezza del Re",
   "type": "theory",
   "fen": "r3kb1r/pp3ppp/2n5/qB1p4/8/1QP2P2/P4P1P/R1B1K2R w KQkq - 0 13",
   "orient": "w",
   "arrows": [
    [
     "e1",
     "g1"
    ]
   ],
   "hl": [
    "g1"
   ],
   "html": "<p>La sicurezza del Re dipende dalle minacce che l&#39;avversario può creare, non solo dalla casa in cui sta. Un Re arroccato può essere in pericolo se davanti a lui si aprono colonne e mancano difensori; un Re al centro, o perfino avanzato, può sopravvivere se le linee che portano a lui sono controllate e i pezzi nemici non riescono a coordinarsi.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "2k2b1r/p1qr1ppp/2p5/3p4/Q7/2P2P2/P2B1P1P/1R3RK1 b - - 5 17",
   "orient": "b",
   "arrows": [
    [
     "f8",
     "c5"
    ]
   ],
   "hl": [
    "c5"
   ],
   "html": "<p>Per valutarla si contano gli scacchi disponibili, le rotture possibili, le case di fuga e i pezzi che possono unirsi all&#39;attacco. Conta anche il controgioco: un difensore che minaccia il Re avversario costringe l&#39;attaccante a pensare al proprio.</p><div class=\"callout\">Dipende dalle minacce che l&#39;avversario può creare, non solo dalla casa del Re: contano scacchi, rotture e case di fuga.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r2qkb1r/pp2pppp/2n2n2/3p4/2PP2b1/2N2N2/PP3PPP/R1BQKB1R w KQkq - 5 7",
   "answer": "d5",
   "casaVuota": false,
   "skill": "La sicurezza del Re",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>la sicurezza del Re</b>.</p>",
   "ok": "Esatto: cxd5.",
   "hint": "Dipende dalle minacce che l&#39;avversario può creare, non solo dalla casa del Re: contano scacchi, rotture e case di fuga."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r3kb1r/pp3ppp/2n5/qB1p4/8/1QP2P2/P4P1P/R1B1K2R w KQkq - 0 13",
   "orient": "w",
   "line": [
    "e1g1"
   ],
   "skill": "La sicurezza del Re",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: la sicurezza del Re."
   ],
   "hintSq": "e1",
   "ok": "Esatto: O-O è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "2k2b1r/p1qr1ppp/2p5/3p4/Q7/2P2P2/P2B1P1P/1R3RK1 b - - 5 17",
   "orient": "b",
   "line": [
    "f8c5"
   ],
   "alternative": [
    "c8d8"
   ],
   "skill": "La sicurezza del Re",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f8",
   "ok": "Esatto: Ac5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "1q1k3r/3r1ppp/1pp5/3P4/8/Q4P2/P4P1P/1R3RK1 b - - 0 23",
   "orient": "b",
   "arrows": [
    [
     "c6",
     "d5"
    ]
   ],
   "hl": [
    "d5"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "2kr1b1r/p1q2ppp/2p5/3p4/8/1QP2P2/P4P1P/1RB2RK1 w - - 2 16",
   "meta": "Alekhine – Winter, 1932. Una partita che mostra bene il tema «La sicurezza del Re»: dipende dalle minacce che l'avversario può creare, non solo dalla casa del Re: contano scacchi, rotture e case di fuga.",
   "moves": [
    "Qa4",
    "Rd7",
    "Bd2",
    "Bc5",
    "c4",
    "Kd8",
    "Ba5",
    "Bb6"
   ],
   "note": {
    "4": "Una scelta tipica del tema «la sicurezza del Re»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "1q1k3r/3r1ppp/1pp5/3P4/8/Q4P2/P4P1P/1R3RK1 b - - 0 23",
   "orient": "b",
   "line": [
    "c6d5"
   ],
   "alternative": [
    "d7d5"
   ],
   "skill": "La sicurezza del Re",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "c6",
   "ok": "Esatto: cxd5 è la scelta della partita. Il motore preferisce di poco Txd5 (vale anche quella)."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "La sicurezza del Re",
     "q": "Quale frase descrive «La sicurezza del Re»?",
     "opts": [
      "Una diagonale di pedoni che si difendono: si attacca dalla parte verso cui punta e si colpisce la base.",
      "Meno isole significano struttura migliore, ma spesso le isole sono il prezzo di un vantaggio altrove.",
      "Dipende dalle minacce che l'avversario può creare, non solo dalla casa del Re: contano scacchi, rotture e case di fuga."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «La sicurezza del Re»: dipende dalle minacce che l'avversario può creare, non solo dalla casa del Re: contano scacchi, rotture e case di fuga."
    },
    {
     "type": "play",
     "fen": "3k4/2r2ppp/1p1q4/3pr3/1R6/1Q3P2/P4P1P/3R2K1 w - - 8 28",
     "orient": "w",
     "line": [
      "b4b6"
     ],
     "skill": "La sicurezza del Re",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Txb6 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "4Q3/2k2ppp/5qr1/3p4/5P2/8/P4P1P/2R4K b - - 4 35",
     "answer": "b6",
     "casaVuota": true,
     "skill": "La sicurezza del Re",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Rb6.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "La sicurezza del Re",
     "q": "A quale argomento corrisponde: «Dipende dalle minacce che l'avversario può creare, non solo dalla casa del Re: contano scacchi, rotture e case di fuga.»?",
     "opts": [
      "Le maggioranze di pedoni",
      "I complessi di colore",
      "La sicurezza del Re"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «La sicurezza del Re»."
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
