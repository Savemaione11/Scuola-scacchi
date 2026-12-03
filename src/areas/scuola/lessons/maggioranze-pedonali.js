/* Unità «Le maggioranze di pedoni» (livello 4) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "maggioranze-pedonali",
 "livello": 4,
 "titolo": "Le maggioranze di pedoni",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqkb1r/pp3ppp/2np1n2/1N2p3/4P3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 7",
  "orient": "w",
  "arrows": [
   [
    "c1",
    "g5"
   ]
  ],
  "hl": [
   "g5"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Le maggioranze di pedoni",
   "type": "theory",
   "fen": "1rbq1rk1/5ppp/p1np4/1p1Np1b1/4P3/2P5/PPN1BPPP/R2Q1RK1 b - - 6 14",
   "orient": "b",
   "arrows": [
    [
     "c8",
     "e6"
    ]
   ],
   "hl": [
    "e6"
   ],
   "html": "<p>C&#39;è una maggioranza quando da una parte si hanno più pedoni dell&#39;avversario: tre contro due sull&#39;ala di Donna, per esempio. Quasi sempre chi ha la maggioranza su un&#39;ala la lascia all&#39;altro sull&#39;ala opposta, quindi il punto è capire quale vale di più.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "R1n5/1r4kp/3pq1p1/2rNp1b1/1N2p3/2P4P/4QPP1/3R2K1 w - - 0 31",
   "orient": "w",
   "arrows": [
    [
     "e2",
     "e4"
    ]
   ],
   "hl": [
    "e4"
   ],
   "html": "<p>La maggioranza serve a fabbricare un passato. Si avanza prima il pedone senza avversario diretto, il candidato, e si scambia finché è libero. Prima di muovere si controlla che i pedoni non diventino deboli lungo la strada e che l&#39;avversario non arrivi prima con la sua maggioranza. Quella dell&#39;ala di Donna di solito vale di più nel finale, perché il passato che crea è lontano dai Re.</p><div class=\"callout\">Avere più pedoni dell&#39;avversario su un&#39;ala serve a creare un pedone passato: si avanza prima il candidato.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqkb1r/pp3ppp/2np1n2/1N2p3/4P3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 7",
   "answer": "g5",
   "casaVuota": true,
   "skill": "Le maggioranze di pedoni",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>le maggioranze di pedoni</b>.</p>",
   "ok": "Esatto: Ag5.",
   "hint": "Avere più pedoni dell&#39;avversario su un&#39;ala serve a creare un pedone passato: si avanza prima il candidato."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "1rbq1rk1/5ppp/p1np4/1p1Np1b1/4P3/2P5/PPN1BPPP/R2Q1RK1 b - - 6 14",
   "orient": "b",
   "line": [
    "c8e6"
   ],
   "alternative": [
    "g7g6",
    "c6e7"
   ],
   "skill": "Le maggioranze di pedoni",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: le maggioranze di pedoni."
   ],
   "hintSq": "c8",
   "ok": "Esatto: Ae6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "R1n5/1r4kp/3pq1p1/2rNp1b1/1N2p3/2P4P/4QPP1/3R2K1 w - - 0 31",
   "orient": "w",
   "line": [
    "e2e4"
   ],
   "skill": "Le maggioranze di pedoni",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "e2",
   "ok": "Esatto: Dxe4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "5b2/3q1rkp/R1rp2p1/3Np3/2P5/7P/4QPP1/R5K1 w - - 5 40",
   "orient": "w",
   "arrows": [
    [
     "a6",
     "a3"
    ]
   ],
   "hl": [
    "a3"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "R1n4k/1r5p/3pq1p1/2rNppb1/1N2P3/2PQ3P/5PP1/3R2K1 b - - 3 29",
   "meta": "Karpov – Dolmatov, 1980. Una partita che mostra bene il tema «Le maggioranze di pedoni»: avere più pedoni dell'avversario su un'ala serve a creare un pedone passato: si avanza prima il candidato.",
   "moves": [
    "Kg7",
    "Qe2",
    "fxe4",
    "Qxe4",
    "Qf5",
    "Qe2",
    "Rf7",
    "c4"
   ],
   "note": {
    "4": "Una scelta tipica del tema «le maggioranze di pedoni»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "5b2/3q1rkp/R1rp2p1/3Np3/2P5/7P/4QPP1/R5K1 w - - 5 40",
   "orient": "w",
   "line": [
    "a6a3"
   ],
   "alternative": [
    "a6a4",
    "a6a5"
   ],
   "skill": "Le maggioranze di pedoni",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "a6",
   "ok": "Esatto: T6a3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Le maggioranze di pedoni",
     "q": "Quale frase descrive «Le maggioranze di pedoni»?",
     "opts": [
      "Meno isole significano struttura migliore, ma spesso le isole sono il prezzo di un vantaggio altrove.",
      "Avere più pedoni dell'avversario su un'ala serve a creare un pedone passato: si avanza prima il candidato.",
      "Una diagonale di pedoni che si difendono: si attacca dalla parte verso cui punta e si colpisce la base."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Le maggioranze di pedoni»: avere più pedoni dell'avversario su un'ala serve a creare un pedone passato: si avanza prima il candidato."
    },
    {
     "type": "play",
     "fen": "2r2b2/6k1/3p2p1/3Npq1p/2P1Q3/R6P/5PP1/6K1 w - - 4 46",
     "orient": "w",
     "line": [
      "a3a7"
     ],
     "skill": "Le maggioranze di pedoni",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Ta7+ è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "5b2/Rr6/3p3k/3Np1p1/2P3P1/8/4QPK1/1q6 w - - 3 52",
     "answer": "b7",
     "casaVuota": false,
     "skill": "Le maggioranze di pedoni",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Txb7.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Le maggioranze di pedoni",
     "q": "A quale argomento corrisponde: «Avere più pedoni dell'avversario su un'ala serve a creare un pedone passato: si avanza prima il candidato.»?",
     "opts": [
      "Il controllo della settima traversa",
      "Le maggioranze di pedoni",
      "I complessi di colore"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Le maggioranze di pedoni»."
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
