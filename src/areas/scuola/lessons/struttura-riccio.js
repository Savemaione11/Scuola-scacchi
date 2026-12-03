/* Unità «La struttura a Riccio» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "struttura-riccio",
 "livello": 5,
 "titolo": "La struttura a Riccio",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rn1qk2r/pb1pbppp/1p2pn2/8/2PQ4/2N2NP1/PP2PPBP/R1B2RK1 b kq - 0 8",
  "orient": "b",
  "arrows": [
   [
    "e8",
    "g8"
   ]
  ],
  "hl": [
   "g8"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "La struttura a Riccio",
   "type": "theory",
   "fen": "r3r1k1/1bqnbppp/pp1ppn2/8/2PNP3/1PN3P1/P2BQPBP/2RR2K1 b - - 5 17",
   "orient": "b",
   "arrows": [
    [
     "a8",
     "c8"
    ]
   ],
   "hl": [
    "c8"
   ],
   "html": "<p>Il Riccio è una formazione nera compatta, con pedoni in a6, b6, d6 ed e6 contro i pedoni bianchi in c4 ed e4. Il Bianco ha più spazio; il Nero manovra dietro la sua barriera aspettando il momento di rompere. Dietro l&#39;apparenza difensiva ci sono due rotture essenziali: ...d5 e ...b5. Quando una arriva al momento giusto, i pezzi neri, ben piazzati dietro i pedoni, si attivano di colpo.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "1q2r1k1/1b3ppp/pp6/2nn4/3N4/bP1RBPP1/P3Q1BP/3R2K1 w - - 2 25",
   "orient": "w",
   "arrows": [
    [
     "f3",
     "f4"
    ]
   ],
   "hl": [
    "f4"
   ],
   "html": "<p>Per il Bianco non basta impedire le rotture: deve controllare le case d&#39;entrata e non lasciare pezzi mal protetti. E non ogni posizione nata dal Riccio ne conserva il carattere: se il Nero gioca ...e5 scambia flessibilità con un centro chiuso, e il piano diventa guadagnare spazio su un&#39;ala.</p><div class=\"callout\">Il Nero compatto con pedoni in a6, b6, d6, e6 aspetta il momento giusto per le rotture ...d5 o ...b5.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "rn1qk2r/pb1pbppp/1p2pn2/8/2PQ4/2N2NP1/PP2PPBP/R1B2RK1 b kq - 0 8",
   "answer": "g8",
   "casaVuota": true,
   "skill": "La struttura a Riccio",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>la struttura a Riccio</b>.</p>",
   "ok": "Esatto: O-O.",
   "hint": "Il Nero compatto con pedoni in a6, b6, d6, e6 aspetta il momento giusto per le rotture ...d5 o ...b5."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r3r1k1/1bqnbppp/pp1ppn2/8/2PNP3/1PN3P1/P2BQPBP/2RR2K1 b - - 5 17",
   "orient": "b",
   "line": [
    "a8c8"
   ],
   "alternative": [
    "d7f8",
    "h7h6"
   ],
   "skill": "La struttura a Riccio",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: la struttura a Riccio."
   ],
   "hintSq": "a8",
   "ok": "Esatto: Tac8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "1q2r1k1/1b3ppp/pp6/2nn4/3N4/bP1RBPP1/P3Q1BP/3R2K1 w - - 2 25",
   "orient": "w",
   "line": [
    "f3f4"
   ],
   "skill": "La struttura a Riccio",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f3",
   "ok": "Esatto: f4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "1q2r1k1/5ppp/pp6/2B2N2/4bP2/1P1R2P1/P3Q2P/6K1 b - - 0 29",
   "orient": "b",
   "arrows": [
    [
     "e4",
     "d3"
    ]
   ],
   "hl": [
    "d3"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "1q2r1k1/1b1n1ppp/pp3n2/3P4/3N4/bPR1BPP1/P3Q1BP/3R2K1 b - - 0 23",
   "meta": "Yermolinsky – Salov, 1997. Una partita che mostra bene il tema «La struttura a Riccio»: il Nero compatto con pedoni in a6, b6, d6, e6 aspetta il momento giusto per le rotture ...d5 o ...b5.",
   "moves": [
    "Nxd5",
    "Rcd3",
    "Nc5",
    "f4",
    "Nxd3",
    "Rxd3",
    "Bc5",
    "Bxd5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «la struttura a Riccio»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "1q2r1k1/5ppp/pp6/2B2N2/4bP2/1P1R2P1/P3Q2P/6K1 b - - 0 29",
   "orient": "b",
   "line": [
    "e4d3"
   ],
   "skill": "La struttura a Riccio",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "e4",
   "ok": "Esatto: Axd3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "La struttura a Riccio",
     "q": "Quale frase descrive «La struttura a Riccio»?",
     "opts": [
      "Come occuparle con le Torri, raddoppiarle e penetrare alla settima traversa.",
      "Forza e debolezza del pedone di donna isolato: quando giocare per l'attacco e quando puntare al finale.",
      "Il Nero compatto con pedoni in a6, b6, d6, e6 aspetta il momento giusto per le rotture ...d5 o ...b5."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «La struttura a Riccio»: il Nero compatto con pedoni in a6, b6, d6, e6 aspetta il momento giusto per le rotture ...d5 o ...b5."
    },
    {
     "type": "play",
     "fen": "6rk/6pp/p4p2/2pQ1N2/5P1P/1P4P1/P3q1K1/8 w - - 5 37",
     "orient": "w",
     "line": [
      "g2h3"
     ],
     "alternative": [
      "g2g1"
     ],
     "skill": "La struttura a Riccio",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Rh3 è la scelta della partita. Il motore preferisce di poco Rg1 (vale anche quella).",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "3r4/3q3k/p4pp1/7p/2Q1NP1P/1P4P1/P4K2/8 b - - 3 44",
     "answer": "e7",
     "casaVuota": true,
     "skill": "La struttura a Riccio",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: De7.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "La struttura a Riccio",
     "q": "A quale argomento corrisponde: «Il Nero compatto con pedoni in a6, b6, d6, e6 aspetta il momento giusto per le rotture ...d5 o ...b5.»?",
     "opts": [
      "Valutare una posizione",
      "Il blocco del pedone passato",
      "La struttura a Riccio"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «La struttura a Riccio»."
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
