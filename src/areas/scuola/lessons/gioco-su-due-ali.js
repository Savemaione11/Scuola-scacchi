/* Unità «Gioco su entrambe le ali e cambio d'ala» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "gioco-su-due-ali",
 "livello": 5,
 "titolo": "Gioco su entrambe le ali e cambio d'ala",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bq1rk1/pp1nbppp/2pp1n2/4p1B1/2BPP3/2N2N2/PPP1QPPP/R4RK1 b - - 1 8",
  "orient": "b",
  "arrows": [
   [
    "h7",
    "h6"
   ]
  ],
  "hl": [
   "h6"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Gioco su entrambe le ali e cambio d'ala",
   "type": "theory",
   "fen": "r1bq1rk1/3nbpp1/p1pp3p/1p2p3/3PP3/2NB1NP1/PPP1QPP1/R4RK1 w - - 0 13",
   "orient": "w",
   "arrows": [
    [
     "a2",
     "a4"
    ]
   ],
   "hl": [
    "a4"
   ],
   "html": "<p>Giocare su entrambe le ali significa creare bersagli in settori lontani e sfruttare il fatto che il difensore non può occuparsi di tutti insieme. Prima si lega la difesa su un&#39;ala, in modo che parte dei suoi pezzi vi resti bloccata; poi si apre un secondo fronte sull&#39;altra con i pezzi liberati.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r7/2q2pk1/2bp2p1/2n1p1br/1pB1P3/5PP1/1PP1Q2N/3RRNK1 w - - 0 28",
   "orient": "w",
   "arrows": [
    [
     "c4",
     "d5"
    ]
   ],
   "hl": [
    "d5"
   ],
   "html": "<p>Il cambio d&#39;ala richiede strade: una colonna o traversa aperta per la Torre, una diagonale per l&#39;Alfiere o la Donna e un centro stabile che lasci tempo. Inoltre i pezzi che restano sulla prima ala devono continuare a lavorare: se smettono di legare la difesa, l&#39;avversario si riorganizza.</p><div class=\"callout\">Si lega la difesa su un&#39;ala e si apre un secondo fronte sull&#39;altra con i pezzi liberati.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "r1bq1rk1/pp1nbppp/2pp1n2/4p1B1/2BPP3/2N2N2/PPP1QPPP/R4RK1 b - - 1 8",
   "answer": "h6",
   "casaVuota": true,
   "skill": "Gioco su entrambe le ali e cambio d'ala",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>gioco su entrambe le ali e cambio d&#39;ala</b>.</p>",
   "ok": "Esatto: h6.",
   "hint": "Si lega la difesa su un&#39;ala e si apre un secondo fronte sull&#39;altra con i pezzi liberati."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bq1rk1/3nbpp1/p1pp3p/1p2p3/3PP3/2NB1NP1/PPP1QPP1/R4RK1 w - - 0 13",
   "orient": "w",
   "line": [
    "a2a4"
   ],
   "alternative": [
    "d4d5",
    "c3d1"
   ],
   "skill": "Gioco su entrambe le ali e cambio d'ala",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: gioco su entrambe le ali e cambio d&#39;ala."
   ],
   "hintSq": "a2",
   "ok": "Esatto: a4 è la scelta della partita. Il motore preferisce di poco d5 (vale anche quella)."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r7/2q2pk1/2bp2p1/2n1p1br/1pB1P3/5PP1/1PP1Q2N/3RRNK1 w - - 0 28",
   "orient": "w",
   "line": [
    "c4d5"
   ],
   "alternative": [
    "h2g4",
    "g1g2"
   ],
   "skill": "Gioco su entrambe le ali e cambio d'ala",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "c4",
   "ok": "Esatto: Ad5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "7r/1q3pk1/3p2p1/4p1br/1pQnP3/5PP1/1PP3KN/3RRN2 w - - 8 34",
   "orient": "w",
   "arrows": [
    [
     "d1",
     "d4"
    ]
   ],
   "hl": [
    "d4"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r6r/2q2pk1/2bp2pp/2n1p1b1/1pB1P1P1/5PP1/1PP1Q2N/3RRNK1 b - - 4 26",
   "meta": "Teichmann – Nimzowitsch, 1911. Una partita che mostra bene il tema «Gioco su entrambe le ali e cambio d'ala»: si lega la difesa su un'ala e si apre un secondo fronte sull'altra con i pezzi liberati.",
   "moves": [
    "h5",
    "gxh5",
    "Rxh5",
    "Bd5",
    "Rah8",
    "Bxc6",
    "Qxc6",
    "Qc4"
   ],
   "note": {
    "4": "Una scelta tipica del tema «gioco su entrambe le ali e cambio d'ala»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "7r/1q3pk1/3p2p1/4p1br/1pQnP3/5PP1/1PP3KN/3RRN2 w - - 8 34",
   "orient": "w",
   "line": [
    "d1d4"
   ],
   "alternative": [
    "h2g4"
   ],
   "skill": "Gioco su entrambe le ali e cambio d'ala",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "d1",
   "ok": "Esatto: Txd4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Gioco su entrambe le ali e cambio d'ala",
     "q": "Quale frase descrive «Gioco su entrambe le ali e cambio d'ala»?",
     "opts": [
      "Case che l'avversario non può più controllare coi pedoni, dove un pezzo si installa in modo stabile.",
      "L'attacco di minoranza e le idee centrali dalla struttura più frequente delle partite di Donna.",
      "Si lega la difesa su un'ala e si apre un secondo fronte sull'altra con i pezzi liberati."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Gioco su entrambe le ali e cambio d'ala»: si lega la difesa su un'ala e si apre un secondo fronte sull'altra con i pezzi liberati."
    },
    {
     "type": "play",
     "fen": "7r/4b1k1/3p2p1/7r/1p1qpP2/6P1/1PP2NK1/3R1N2 w - - 0 40",
     "orient": "w",
     "line": [
      "d1d4"
     ],
     "skill": "Gioco su entrambe le ali e cambio d'ala",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Txd4 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "7r/6k1/6p1/3R4/1p2pPPr/8/1PP2K2/5N2 b - - 0 44",
     "answer": "g4",
     "casaVuota": false,
     "skill": "Gioco su entrambe le ali e cambio d'ala",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Txg4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Gioco su entrambe le ali e cambio d'ala",
     "q": "A quale argomento corrisponde: «Si lega la difesa su un'ala e si apre un secondo fronte sull'altra con i pezzi liberati.»?",
     "opts": [
      "Colonne aperte",
      "Il pedone isolato",
      "Gioco su entrambe le ali e cambio d'ala"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Gioco su entrambe le ali e cambio d'ala»."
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
