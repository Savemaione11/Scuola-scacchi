/* Unità «Centralizzare la Donna» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "donna-al-centro",
 "livello": 5,
 "titolo": "Centralizzare la Donna",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rn1q1rk1/pbppppbp/1p3np1/8/1PP5/5NP1/PB1PPPBP/RN1QK2R w KQ - 2 7",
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
   "title": "Centralizzare la Donna",
   "type": "theory",
   "fen": "r2q1rk1/pbpn1pbp/1p1p1np1/4p3/1PP5/3P1NP1/PB1NPPBP/R2Q1RK1 w - e6 0 10",
   "orient": "w",
   "arrows": [
    [
     "d1",
     "c2"
    ]
   ],
   "hl": [
    "c2"
   ],
   "html": "<p>La Donna è il pezzo che guadagna di più dal centro: da d4, d5, e4 o e5 raggiunge entrambe le ali e cambia bersaglio in una mossa. Ma è anche il pezzo più vulnerabile, perché ogni pezzo leggero che la attacca le fa perdere un tempo. Si centralizza solo quando l&#39;avversario non può cacciarla guadagnando tempo.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r3rnk1/2q2pb1/1p1p1npp/pPp1p3/2PPb3/P1Q1PNP1/1B3PBP/R2R1NK1 b - - 2 17",
   "orient": "b",
   "arrows": [
    [
     "e5",
     "d4"
    ]
   ],
   "hl": [
    "d4"
   ],
   "html": "<p>Centralizzare non vuol dire per forza occupare una casa centrale: una Donna in b2 sulla lunga diagonale, o su una colonna aperta, controlla il centro da lontano ed è più al sicuro. Conta che sorvegli più case importanti insieme e sostenga gli altri pezzi.</p><div class=\"callout\">La Donna rende al centro, ma solo se nessun pezzo leggero può cacciarla con guadagno di tempo.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rn1q1rk1/pbppppbp/1p3np1/8/1PP5/5NP1/PB1PPPBP/RN1QK2R w KQ - 2 7",
   "answer": "g1",
   "casaVuota": true,
   "skill": "Centralizzare la Donna",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>centralizzare la Donna</b>.</p>",
   "ok": "Esatto: O-O.",
   "hint": "La Donna rende al centro, ma solo se nessun pezzo leggero può cacciarla con guadagno di tempo."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r2q1rk1/pbpn1pbp/1p1p1np1/4p3/1PP5/3P1NP1/PB1NPPBP/R2Q1RK1 w - e6 0 10",
   "orient": "w",
   "line": [
    "d1c2"
   ],
   "alternative": [
    "e2e4",
    "a2a4"
   ],
   "skill": "Centralizzare la Donna",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: centralizzare la Donna."
   ],
   "hintSq": "d1",
   "ok": "Esatto: Dc2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r3rnk1/2q2pb1/1p1p1npp/pPp1p3/2PPb3/P1Q1PNP1/1B3PBP/R2R1NK1 b - - 2 17",
   "orient": "b",
   "line": [
    "e5d4"
   ],
   "alternative": [
    "f8d7",
    "c5d4"
   ],
   "skill": "Centralizzare la Donna",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "e5",
   "ok": "Esatto: exd4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r3rn2/3n1pk1/1p1p2pp/pP6/2q1b3/P4NP1/3Q1PBP/R2R1NK1 w - - 0 22",
   "orient": "w",
   "arrows": [
    [
     "d2",
     "b2"
    ]
   ],
   "hl": [
    "b2"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r3rnk1/1bq2pb1/1p1p1npp/pPp1p3/2P5/P2PPNP1/1BQ2PBP/R2R1NK1 w - - 1 16",
   "meta": "Réti – Capablanca, 1924. Una partita che mostra bene il tema «Centralizzare la Donna»: la Donna rende al centro, ma solo se nessun pezzo leggero può cacciarla con guadagno di tempo.",
   "moves": [
    "d4",
    "Be4",
    "Qc3",
    "exd4",
    "exd4",
    "N6d7",
    "Qd2",
    "cxd4"
   ],
   "note": {
    "4": "Una scelta tipica del tema «centralizzare la Donna»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r3rn2/3n1pk1/1p1p2pp/pP6/2q1b3/P4NP1/3Q1PBP/R2R1NK1 w - - 0 22",
   "orient": "w",
   "line": [
    "d2b2"
   ],
   "skill": "Centralizzare la Donna",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "d2",
   "ok": "Esatto: Db2+ è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Centralizzare la Donna",
     "q": "Quale frase descrive «Centralizzare la Donna»?",
     "opts": [
      "La Donna rende al centro, ma solo se nessun pezzo leggero può cacciarla con guadagno di tempo.",
      "Avere più pedoni dell'avversario su un'ala serve a creare un pedone passato: si avanza prima il candidato.",
      "Un gruppo di case dello stesso colore che nessun pedone controlla e che l'Alfiere di quel colore non difende più."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Centralizzare la Donna»: la Donna rende al centro, ma solo se nessun pezzo leggero può cacciarla con guadagno di tempo."
    },
    {
     "type": "play",
     "fen": "4rnk1/r2n1p2/1p1R2pp/pP5q/3Nb3/P3N1P1/1Q3PBP/3R2K1 b - - 6 26",
     "orient": "b",
     "line": [
      "e4g2"
     ],
     "skill": "Centralizzare la Donna",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Axg2 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "4rnk1/r2n1p2/1pNR2pp/pPq5/2N5/P5P1/1Q3PKP/3R4 b - - 4 29",
     "answer": "c7",
     "casaVuota": true,
     "skill": "Centralizzare la Donna",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Tc7.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Centralizzare la Donna",
     "q": "A quale argomento corrisponde: «La Donna rende al centro, ma solo se nessun pezzo leggero può cacciarla con guadagno di tempo.»?",
     "opts": [
      "Centralizzare la Donna",
      "Case deboli e avamposti",
      "La struttura Carlsbad"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Centralizzare la Donna»."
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
