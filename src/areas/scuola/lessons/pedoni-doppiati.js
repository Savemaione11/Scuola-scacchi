/* Unità «I pedoni doppiati» (livello 4) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "pedoni-doppiati",
 "livello": 4,
 "titolo": "I pedoni doppiati",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqr1k1/pppp1ppp/2n2n2/1Bb1p3/4P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 3 7",
  "orient": "w",
  "arrows": [
   [
    "f1",
    "e1"
   ]
  ],
  "hl": [
   "e1"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "I pedoni doppiati",
   "type": "theory",
   "fen": "r2qr1k1/2p2pp1/p1np1n1p/1pb1p3/4P2B/1bPP1N2/PP1N1PPP/R2QR1K1 w - - 0 13",
   "orient": "w",
   "arrows": [
    [
     "a2",
     "b3"
    ]
   ],
   "hl": [
    "b3"
   ],
   "html": "<p>I pedoni doppiati nascono da una ripresa, e la ripresa porta sempre qualcosa in cambio: una colonna semiaperta, un pedone in più al centro o la coppia degli Alfieri. Per questo non sono buoni né cattivi in sé.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r3r1k1/2pnqpp1/p2p1n1p/1pb1p3/4P2B/1PPP3P/1P1N1PPN/R2QR1K1 w - - 3 16",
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
   "html": "<p>Per valutarli bastano due domande. Possono muoversi? Se sono bloccati non guadagnano spazio e lasciano case fisse all&#39;avversario. Hanno un pedone vicino che li protegge? Se sì sono solidi, se no diventano un bersaglio. Chi gioca contro di loro ha due strade: bloccarli e giocare altrove, oppure eliminare il pedone vicino e poi attaccarli.</p><div class=\"callout\">Due pedoni dello stesso colore sulla stessa colonna: né buoni né cattivi in sé, dipende da cosa si ottiene in cambio.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqr1k1/pppp1ppp/2n2n2/1Bb1p3/4P3/2PP1N2/PP3PPP/RNBQ1RK1 w - - 3 7",
   "answer": "e1",
   "casaVuota": true,
   "skill": "I pedoni doppiati",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>i pedoni doppiati</b>.</p>",
   "ok": "Esatto: Te1.",
   "hint": "Due pedoni dello stesso colore sulla stessa colonna: né buoni né cattivi in sé, dipende da cosa si ottiene in cambio."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r2qr1k1/2p2pp1/p1np1n1p/1pb1p3/4P2B/1bPP1N2/PP1N1PPP/R2QR1K1 w - - 0 13",
   "orient": "w",
   "line": [
    "a2b3"
   ],
   "alternative": [
    "d2b3"
   ],
   "skill": "I pedoni doppiati",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: i pedoni doppiati."
   ],
   "hintSq": "a2",
   "ok": "Esatto: axb3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r3r1k1/2pnqpp1/p2p1n1p/1pb1p3/4P2B/1PPP3P/1P1N1PPN/R2QR1K1 w - - 3 16",
   "orient": "w",
   "line": [
    "d2f1"
   ],
   "alternative": [
    "h2f3",
    "b3b4"
   ],
   "skill": "I pedoni doppiati",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "d2",
   "ok": "Esatto: Cdf1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r3r1k1/2pn1pp1/3pqn1p/bp2p3/4P1NB/2PPN2P/1P3PP1/R2QR1K1 b - - 1 20",
   "orient": "b",
   "arrows": [
    [
     "a5",
     "b6"
    ]
   ],
   "hl": [
    "b6"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "rn1qr1k1/2p2pp1/p2p1n1p/1pb1p3/4P2B/1PPP1N1P/1P1N1PP1/R2QR1K1 b - - 0 14",
   "meta": "Anand – Carlsen, 2013. Una partita che mostra bene il tema «I pedoni doppiati»: due pedoni dello stesso colore sulla stessa colonna: né buoni né cattivi in sé, dipende da cosa si ottiene in cambio.",
   "moves": [
    "Nbd7",
    "Nh2",
    "Qe7",
    "Ndf1",
    "Bb6",
    "Ne3",
    "Qe6",
    "b4"
   ],
   "note": {
    "4": "Una scelta tipica del tema «i pedoni doppiati»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r3r1k1/2pn1pp1/3pqn1p/bp2p3/4P1NB/2PPN2P/1P3PP1/R2QR1K1 b - - 1 20",
   "orient": "b",
   "line": [
    "a5b6"
   ],
   "alternative": [
    "f6g4"
   ],
   "skill": "I pedoni doppiati",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "a5",
   "ok": "Esatto: Ab6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "I pedoni doppiati",
     "q": "Quale frase descrive «I pedoni doppiati»?",
     "opts": [
      "Due pedoni dello stesso colore sulla stessa colonna: né buoni né cattivi in sé, dipende da cosa si ottiene in cambio.",
      "Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo.",
      "Un pedone spinto in territorio nemico che non si riesce a eliminare: vale per le case che controlla."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «I pedoni doppiati»: due pedoni dello stesso colore sulla stessa colonna: né buoni né cattivi in sé, dipende da cosa si ottiene in cambio."
    },
    {
     "type": "play",
     "fen": "r3r1k1/2p2pp1/1b1p1q1p/1p2p3/4P1Q1/2PPN2P/1P3PP1/R3R1K1 b - - 1 23",
     "orient": "b",
     "line": [
      "b6e3"
     ],
     "skill": "I pedoni doppiati",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Axe3 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "4r1k1/5pp1/2qp3p/1p3Q2/2ppP3/2P1P2P/1P4PK/3R4 w - - 0 31",
     "answer": "d4",
     "casaVuota": false,
     "skill": "I pedoni doppiati",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Txd4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "I pedoni doppiati",
     "q": "A quale argomento corrisponde: «Due pedoni dello stesso colore sulla stessa colonna: né buoni né cattivi in sé, dipende da cosa si ottiene in cambio.»?",
     "opts": [
      "I pedoni doppiati",
      "Le catene di pedoni",
      "Le isole di pedoni"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «I pedoni doppiati»."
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
