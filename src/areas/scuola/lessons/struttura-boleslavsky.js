/* Unità «La struttura Boleslavsky» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "struttura-boleslavsky",
 "livello": 5,
 "titolo": "La struttura Boleslavsky",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq e6 0 7",
  "orient": "w",
  "arrows": [
   [
    "d4",
    "b3"
   ]
  ],
  "hl": [
   "b3"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "La struttura Boleslavsky",
   "type": "theory",
   "fen": "rnr3k1/1q2bppp/pp1pbn2/4p3/P3P3/1NN1B3/1PPRBPPP/R3Q1K1 b - - 7 14",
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
   "html": "<p>Nella struttura Boleslavsky il Nero scambia il pedone c con il pedone d del Bianco e gioca ...e5 con il pedone ancora in d6. Guadagna spazio, controlla d4 ed f4 e ottiene gioco attivo. In cambio accetta due debolezze: la casa d5, che nessun pedone nero può più attaccare, e il pedone arretrato in d6.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1r3k1/1q3ppp/p4n2/2pb4/P3p3/5P2/1PPRBQPP/2NR2K1 w - - 0 22",
   "orient": "w",
   "arrows": [
    [
     "f2",
     "e3"
    ]
   ],
   "hl": [
    "e3"
   ],
   "html": "<p>Tutta la lotta ruota intorno a d5. Il Bianco deve eliminare o deviare i difensori di quella casa, l&#39;Alfiere dei campi chiari e i Cavalli, prima di installarvi un pezzo: se la occupa troppo presto, il Nero scambia e non resta nulla. Il Nero prepara ...d5: se riesce a farlo in buone condizioni, la debolezza sparisce e il pedone e diventa una forza.</p><div class=\"callout\">Il Nero gioca ...e5 con il pedone ancora in d6: guadagna spazio, ma accetta la casa d5 debole e il pedone d6 arretrato.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbqkb1r/1p3ppp/p2p1n2/4p3/3NP3/2N5/PPP1BPPP/R1BQK2R w KQkq e6 0 7",
   "answer": "b3",
   "casaVuota": true,
   "skill": "La struttura Boleslavsky",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>la struttura Boleslavsky</b>.</p>",
   "ok": "Esatto: Cb3.",
   "hint": "Il Nero gioca ...e5 con il pedone ancora in d6: guadagna spazio, ma accetta la casa d5 debole e il pedone d6 arretrato."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "rnr3k1/1q2bppp/pp1pbn2/4p3/P3P3/1NN1B3/1PPRBPPP/R3Q1K1 b - - 7 14",
   "orient": "b",
   "line": [
    "b8d7"
   ],
   "alternative": [
    "b8c6",
    "h7h6"
   ],
   "skill": "La struttura Boleslavsky",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: la struttura Boleslavsky."
   ],
   "hintSq": "b8",
   "ok": "Esatto: Cbd7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1r3k1/1q3ppp/p4n2/2pb4/P3p3/5P2/1PPRBQPP/2NR2K1 w - - 0 22",
   "orient": "w",
   "line": [
    "f2e3"
   ],
   "alternative": [
    "d2d5"
   ],
   "skill": "La struttura Boleslavsky",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f2",
   "ok": "Esatto: De3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "2r1r1k1/1q3ppp/p3bn2/8/P1p1pP2/1P2Q2P/2PRB1PK/2NR4 b - - 2 26",
   "orient": "b",
   "arrows": [
    [
     "b7",
     "c7"
    ]
   ],
   "hl": [
    "c7"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1r3k1/1q2bppp/pp3n2/3b4/P3p3/4BP2/1PPRBQPP/2NR2K1 b - - 1 20",
   "meta": "Unzicker – Bronstein, 1955. Una partita che mostra bene il tema «La struttura Boleslavsky»: il Nero gioca ...e5 con il pedone ancora in d6: guadagna spazio, ma accetta la casa d5 debole e il pedone d6 arretrato.",
   "moves": [
    "Bc5",
    "Bxc5",
    "bxc5",
    "Qe3",
    "Re8",
    "f4",
    "c4",
    "b3"
   ],
   "note": {
    "4": "Una scelta tipica del tema «la struttura Boleslavsky»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "2r1r1k1/1q3ppp/p3bn2/8/P1p1pP2/1P2Q2P/2PRB1PK/2NR4 b - - 2 26",
   "orient": "b",
   "line": [
    "b7c7"
   ],
   "alternative": [
    "h7h5",
    "b7b8"
   ],
   "skill": "La struttura Boleslavsky",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "b7",
   "ok": "Esatto: Dc7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "La struttura Boleslavsky",
     "q": "Quale frase descrive «La struttura Boleslavsky»?",
     "opts": [
      "Il Nero gioca ...e5 con il pedone ancora in d6: guadagna spazio, ma accetta la casa d5 debole e il pedone d6 arretrato.",
      "Case che l'avversario non può più controllare coi pedoni, dove un pezzo si installa in modo stabile.",
      "L'attacco di minoranza e le idee centrali dalla struttura più frequente delle partite di Donna."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «La struttura Boleslavsky»: il Nero gioca ...e5 con il pedone ancora in d6: guadagna spazio, ma accetta la casa d5 debole e il pedone d6 arretrato."
    },
    {
     "type": "play",
     "fen": "2r1r1k1/2q2ppp/8/p7/P2RnP2/1N2pQ1P/2P3PK/3R4 b - - 3 32",
     "orient": "b",
     "line": [
      "e4g5"
     ],
     "skill": "La struttura Boleslavsky",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Cg5 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "4r2k/5pR1/8/p5Qp/P4P2/1N5P/2q3PK/4q3 b - - 2 41",
     "answer": "g2",
     "casaVuota": false,
     "skill": "La struttura Boleslavsky",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Dxg2+.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "La struttura Boleslavsky",
     "q": "A quale argomento corrisponde: «Il Nero gioca ...e5 con il pedone ancora in d6: guadagna spazio, ma accetta la casa d5 debole e il pedone d6 arretrato.»?",
     "opts": [
      "La struttura Boleslavsky",
      "Colonne aperte",
      "Il pedone isolato"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «La struttura Boleslavsky»."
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
