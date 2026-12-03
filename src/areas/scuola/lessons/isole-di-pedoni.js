/* Unità «Le isole di pedoni» (livello 4) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "isole-di-pedoni",
 "livello": 4,
 "titolo": "Le isole di pedoni",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqkb1r/pp1n1p1p/4pp2/2Pp4/8/4PN2/PPP2PPP/RN1QKB1R w KQkq - 2 7",
  "orient": "w",
  "arrows": [
   [
    "c2",
    "c4"
   ]
  ],
  "hl": [
   "c4"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Le isole di pedoni",
   "type": "theory",
   "fen": "r1bqkb1r/p4p1p/1np1pp2/8/8/2P1PN2/P1QN1PPP/R3KB1R b KQkq - 1 11",
   "orient": "b",
   "arrows": [
    [
     "f8",
     "g7"
    ]
   ],
   "hl": [
    "g7"
   ],
   "html": "<p>Un&#39;isola è un gruppo di pedoni su colonne vicine, separato dagli altri da almeno una colonna senza pedoni amici. Con pedoni in a2, b2, f2, g2 e h2 il Bianco ha due isole; con a7, b7, d6 e h7 il Nero ne ha tre. Un pedone che forma un&#39;isola da solo è isolato.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1b2rk1/p4pbp/1n2pq2/2p2p2/4P3/2PB1N2/P1QN1PPP/2R2RK1 w - - 0 16",
   "orient": "w",
   "arrows": [
    [
     "f1",
     "e1"
    ]
   ],
   "hl": [
    "e1"
   ],
   "html": "<p>La regola generale dice che chi ha meno isole ha la struttura migliore. Ma le isole si pagano quasi sempre con qualcosa: una colonna aperta, la coppia degli Alfieri, una combinazione. Contano soprattutto nel finale: con molti pezzi in campo l&#39;attività compensa, quando si scambia ogni pedone isolato diventa un bersaglio.</p><div class=\"callout\">Meno isole significano struttura migliore, ma spesso le isole sono il prezzo di un vantaggio altrove.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqkb1r/pp1n1p1p/4pp2/2Pp4/8/4PN2/PPP2PPP/RN1QKB1R w KQkq - 2 7",
   "answer": "c4",
   "casaVuota": true,
   "skill": "Le isole di pedoni",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>le isole di pedoni</b>.</p>",
   "ok": "Esatto: c4.",
   "hint": "Meno isole significano struttura migliore, ma spesso le isole sono il prezzo di un vantaggio altrove."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bqkb1r/p4p1p/1np1pp2/8/8/2P1PN2/P1QN1PPP/R3KB1R b KQkq - 1 11",
   "orient": "b",
   "line": [
    "f8g7"
   ],
   "alternative": [
    "f6f5",
    "d8c7"
   ],
   "skill": "Le isole di pedoni",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: le isole di pedoni."
   ],
   "hintSq": "f8",
   "ok": "Esatto: Ag7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1b2rk1/p4pbp/1n2pq2/2p2p2/4P3/2PB1N2/P1QN1PPP/2R2RK1 w - - 0 16",
   "orient": "w",
   "line": [
    "f1e1"
   ],
   "alternative": [
    "c3c4",
    "a2a4"
   ],
   "skill": "Le isole di pedoni",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f1",
   "ok": "Esatto: Tfe1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r2r2k1/pb3p1p/1n2p3/2N5/P1pP4/8/2R2PPP/4RBK1 b - - 0 23",
   "orient": "b",
   "arrows": [
    [
     "b7",
     "c6"
    ]
   ],
   "hl": [
    "c6"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1b1k2r/p4pbp/1np1pq2/5p2/4P3/2PB1N2/P1QN1PPP/2R1K2R b Kkq - 2 14",
   "meta": "Carlsen – Kramnik, 2013. Una partita che mostra bene il tema «Le isole di pedoni»: meno isole significano struttura migliore, ma spesso le isole sono il prezzo di un vantaggio altrove.",
   "moves": [
    "O-O",
    "O-O",
    "c5",
    "Rfe1",
    "Rd8",
    "a4",
    "c4",
    "Bf1"
   ],
   "note": {
    "4": "Una scelta tipica del tema «le isole di pedoni»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r2r2k1/pb3p1p/1n2p3/2N5/P1pP4/8/2R2PPP/4RBK1 b - - 0 23",
   "orient": "b",
   "line": [
    "b7c6"
   ],
   "alternative": [
    "b7d5"
   ],
   "skill": "Le isole di pedoni",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "b7",
   "ok": "Esatto: Ac6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Le isole di pedoni",
     "q": "Quale frase descrive «Le isole di pedoni»?",
     "opts": [
      "Meno isole significano struttura migliore, ma spesso le isole sono il prezzo di un vantaggio altrove.",
      "Avere più pedoni dell'avversario su un'ala serve a creare un pedone passato: si avanza prima il candidato.",
      "Un gruppo di case dello stesso colore che nessun pedone controlla e che l'Alfiere di quel colore non difende più."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Le isole di pedoni»: meno isole significano struttura migliore, ma spesso le isole sono il prezzo di un vantaggio altrove."
    },
    {
     "type": "play",
     "fen": "r5k1/3b3p/1p2p3/8/2Br4/8/2R2PPP/4R1K1 w - - 1 28",
     "orient": "w",
     "line": [
      "h2h3"
     ],
     "alternative": [
      "c4b3",
      "c4a2"
     ],
     "skill": "Le isole di pedoni",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: h3 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "8/8/1p3kb1/4p2p/3R3K/rB2R2P/5PP1/8 b - - 0 38",
     "answer": "d4",
     "casaVuota": false,
     "skill": "Le isole di pedoni",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: exd4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Le isole di pedoni",
     "q": "A quale argomento corrisponde: «Meno isole significano struttura migliore, ma spesso le isole sono il prezzo di un vantaggio altrove.»?",
     "opts": [
      "Le isole di pedoni",
      "Case deboli e avamposti",
      "La struttura Carlsbad"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Le isole di pedoni»."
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
