/* Unità «Il buco in d5» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "buco-in-d5",
 "livello": 5,
 "titolo": "Il buco in d5",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqkb1r/1p2pppp/p2p1n2/8/3QP1P1/2N4P/PPP2P2/R1B1KB1R b KQkq - 0 8",
  "orient": "b",
  "arrows": [
   [
    "e7",
    "e5"
   ]
  ],
  "hl": [
   "e5"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Il buco in d5",
   "type": "theory",
   "fen": "r1bqk2r/1p2bppp/p2p1n2/4p3/4P1P1/2NQ3P/PPP2P2/R1B1KB1R w KQkq - 2 10",
   "orient": "w",
   "arrows": [
    [
     "g4",
     "g5"
    ]
   ],
   "hl": [
    "g5"
   ],
   "html": "<p>La casa d5 è il punto debole tipico delle strutture in cui il Nero gioca ...e5 dopo aver scambiato il pedone c, come in molte varianti della Siciliana. Nessun pedone nero la controlla più: restano i pezzi, soprattutto il Cavallo da f6 o b6 e l&#39;Alfiere chiaro.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "2rq1rk1/1p1nbppp/p2pb3/4p1P1/4P3/2N1BP1P/PPPQ4/1K1R1B1R w - - 3 16",
   "orient": "w",
   "arrows": [
    [
     "h3",
     "h4"
    ]
   ],
   "hl": [
    "h4"
   ],
   "html": "<p>Il piano del Bianco è scambiare quei difensori e poi occupare d5, di norma con un Cavallo. Contro il Cavallo serve Ag5xf6; contro l&#39;Alfiere Ah3 o Ag4, o anche un sacrificio di qualità. Quando il Nero ha perso l&#39;Alfiere chiaro il controllo di d5 si estende a tutte le case chiare del centro.</p><div class=\"callout\">Nelle strutture siciliane con ...e5 la casa d5 non è più difendibile dai pedoni neri: si scambiano i difensori e si occupa.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "r1bqkb1r/1p2pppp/p2p1n2/8/3QP1P1/2N4P/PPP2P2/R1B1KB1R b KQkq - 0 8",
   "answer": "e5",
   "casaVuota": true,
   "skill": "Il buco in d5",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il buco in d5</b>.</p>",
   "ok": "Esatto: e5.",
   "hint": "Nelle strutture siciliane con ...e5 la casa d5 non è più difendibile dai pedoni neri: si scambiano i difensori e si occupa."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bqk2r/1p2bppp/p2p1n2/4p3/4P1P1/2NQ3P/PPP2P2/R1B1KB1R w KQkq - 2 10",
   "orient": "w",
   "line": [
    "g4g5"
   ],
   "skill": "Il buco in d5",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il buco in d5."
   ],
   "hintSq": "g4",
   "ok": "Esatto: g5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "2rq1rk1/1p1nbppp/p2pb3/4p1P1/4P3/2N1BP1P/PPPQ4/1K1R1B1R w - - 3 16",
   "orient": "w",
   "line": [
    "h3h4"
   ],
   "skill": "Il buco in d5",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "h3",
   "ok": "Esatto: h4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "2r2rk1/4bppp/pq1p4/1p1Np1P1/4P2P/5P1R/PPPQ4/1K1R4 b - - 1 20",
   "orient": "b",
   "arrows": [
    [
     "b6",
     "d8"
    ]
   ],
   "hl": [
    "d8"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r2q1rk1/1p2bppp/p2pb3/2n1p1P1/4P3/2N1BP1P/PPPQ4/2KR1B1R b - - 0 14",
   "meta": "Fischer – Bolbochan, 1962. Una partita che mostra bene il tema «Il buco in d5»: nelle strutture siciliane con ...e5 la casa d5 non è più difendibile dai pedoni neri: si scambiano i difensori e si occupa.",
   "moves": [
    "Rc8",
    "Kb1",
    "Nd7",
    "h4",
    "b5",
    "Bh3",
    "Bxh3",
    "Rxh3"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il buco in d5»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "2r2rk1/4bppp/pq1p4/1p1Np1P1/4P2P/5P1R/PPPQ4/1K1R4 b - - 1 20",
   "orient": "b",
   "line": [
    "b6d8"
   ],
   "alternative": [
    "b6b7"
   ],
   "skill": "Il buco in d5",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "b6",
   "ok": "Esatto: Dd8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il buco in d5",
     "q": "Quale frase descrive «Il buco in d5»?",
     "opts": [
      "Un Alfiere vale quanto i pedoni sul suo colore gli permettono. Come migliorarlo o scambiarlo.",
      "Quando i due Alfieri valgono più di Alfiere e Cavallo, e come sfruttarli nelle posizioni aperte.",
      "Nelle strutture siciliane con ...e5 la casa d5 non è più difendibile dai pedoni neri: si scambiano i difensori e si occupa."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Il buco in d5»: nelle strutture siciliane con ...e5 la casa d5 non è più difendibile dai pedoni neri: si scambiano i difensori e si occupa."
    },
    {
     "type": "play",
     "fen": "2rq1rk1/4bppp/p2p4/1p1N2P1/4Pp1P/7R/PPPQ4/1K1R4 w - - 0 22",
     "orient": "w",
     "line": [
      "d2f4"
     ],
     "alternative": [
      "h3f3",
      "d1f1"
     ],
     "skill": "Il buco in d5",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Dxf4 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "3r1rk1/q3bp1p/p2p2p1/1p1N2P1/4P1QP/2R5/PPP5/1K1R4 b - - 1 26",
     "answer": "d7",
     "casaVuota": true,
     "skill": "Il buco in d5",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Dd7.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il buco in d5",
     "q": "A quale argomento corrisponde: «Nelle strutture siciliane con ...e5 la casa d5 non è più difendibile dai pedoni neri: si scambiano i difensori e si occupa.»?",
     "opts": [
      "Il pedone passato protetto",
      "Il cuneo di pedone",
      "Il buco in d5"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il buco in d5»."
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
