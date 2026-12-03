/* Unità «Imprigionare o dominare un pezzo» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "pezzo-dominato",
 "livello": 5,
 "titolo": "Imprigionare o dominare un pezzo",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rn1q1rk1/pbppbppp/1p2pn2/8/2PP4/2N2NP1/PP2PPBP/R1BQK2R w KQ - 5 7",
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
   "title": "Imprigionare o dominare un pezzo",
   "type": "theory",
   "fen": "rn1q1rk1/pb2bppp/1p2pn2/3pN3/3P4/2N3P1/PP2PPBP/R1BQ1RK1 w - - 0 10",
   "orient": "w",
   "arrows": [
    [
     "c1",
     "f4"
    ]
   ],
   "hl": [
    "f4"
   ],
   "html": "<p>Un pezzo vale quanto le sue case. Un Cavallo senza salti utili o una Torre senza colonna possono valere meno di un pedone, qualunque cosa dica il conto del materiale. Chiudere un pezzo avversario vuol dire togliergli quelle case, con i pedoni o con i pezzi, finché non può partecipare alla lotta.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "rn1q1rk1/1b2bppp/pp2pn2/3pN3/3P1B2/2N3P1/PP2PPBP/2RQ1RK1 b - - 1 11",
   "orient": "b",
   "arrows": [
    [
     "b6",
     "b5"
    ]
   ],
   "hl": [
    "b5"
   ],
   "html": "<p>I pedoni sono lo strumento più duraturo, perché controllano case senza esporsi agli scambi: un pedone nero in b4 controlla a3 e c3, un pedone bianco in d5 controlla c6 ed e6. I pezzi completano il lavoro: un Alfiere davanti a una Torre la lascia senza colonna. Non vince da solo, ma riduce le forze utili dell&#39;avversario: se su un&#39;ala gioca con meno pezzi, quella è l&#39;ala da attaccare.</p><div class=\"callout\">Un pezzo vale quanto le case che ha a disposizione: togliergliele lo rende inutile.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rn1q1rk1/pbppbppp/1p2pn2/8/2PP4/2N2NP1/PP2PPBP/R1BQK2R w KQ - 5 7",
   "answer": "g1",
   "casaVuota": true,
   "skill": "Imprigionare o dominare un pezzo",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>imprigionare o dominare un pezzo</b>.</p>",
   "ok": "Esatto: O-O.",
   "hint": "Un pezzo vale quanto le case che ha a disposizione: togliergliele lo rende inutile."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "rn1q1rk1/pb2bppp/1p2pn2/3pN3/3P4/2N3P1/PP2PPBP/R1BQ1RK1 w - - 0 10",
   "orient": "w",
   "line": [
    "c1f4"
   ],
   "alternative": [
    "c1g5",
    "h2h4"
   ],
   "skill": "Imprigionare o dominare un pezzo",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: imprigionare o dominare un pezzo."
   ],
   "hintSq": "c1",
   "ok": "Esatto: Af4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "rn1q1rk1/1b2bppp/pp2pn2/3pN3/3P1B2/2N3P1/PP2PPBP/2RQ1RK1 b - - 1 11",
   "orient": "b",
   "line": [
    "b6b5"
   ],
   "alternative": [
    "f6h5",
    "b8d7"
   ],
   "skill": "Imprigionare o dominare un pezzo",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "b6",
   "ok": "Esatto: b5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r2q1rk1/4bppp/p1b1pn2/1p1p4/3P1B2/1QN3PP/PP2PPB1/2R2RK1 b - - 0 14",
   "orient": "b",
   "arrows": [
    [
     "d8",
     "d7"
    ]
   ],
   "hl": [
    "d7"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "rn1q1rk1/pb2bppp/1p2pn2/3pN3/3P4/2N3P1/PP2PPBP/R1BQ1RK1 w - - 0 10",
   "meta": "Sämisch – Nimzowitsch, 1923. Una partita che mostra bene il tema «Imprigionare o dominare un pezzo»: un pezzo vale quanto le case che ha a disposizione: togliergliele lo rende inutile.",
   "moves": [
    "Bf4",
    "a6",
    "Rc1",
    "b5",
    "Qb3",
    "Nc6",
    "Nxc6",
    "Bxc6"
   ],
   "note": {
    "4": "Una scelta tipica del tema «imprigionare o dominare un pezzo»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r2q1rk1/4bppp/p1b1pn2/1p1p4/3P1B2/1QN3PP/PP2PPB1/2R2RK1 b - - 0 14",
   "orient": "b",
   "line": [
    "d8d7"
   ],
   "alternative": [
    "a8c8",
    "d8e8"
   ],
   "skill": "Imprigionare o dominare un pezzo",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "d8",
   "ok": "Esatto: Dd7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Imprigionare o dominare un pezzo",
     "q": "Quale frase descrive «Imprigionare o dominare un pezzo»?",
     "opts": [
      "Un pedone spinto in territorio nemico che non si riesce a eliminare: vale per le case che controlla.",
      "Un pezzo vale quanto le case che ha a disposizione: togliergliele lo rende inutile.",
      "Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Imprigionare o dominare un pezzo»: un pezzo vale quanto le case che ha a disposizione: togliergliele lo rende inutile."
    },
    {
     "type": "play",
     "fen": "r4rk1/3qbppp/p1b1p3/1p1p3n/3P1B2/1QN3PP/PP2PPBK/2R2R2 w - - 3 16",
     "orient": "w",
     "line": [
      "f4d2"
     ],
     "alternative": [
      "e2e3",
      "f4e3"
     ],
     "skill": "Imprigionare o dominare un pezzo",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Ad2 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "r4rk1/3q2pp/p2bp3/1b1p1p1n/1p1PP3/6PP/PP1B1PBK/1NRQ2R1 b - e3 0 20",
     "answer": "e4",
     "casaVuota": false,
     "skill": "Imprigionare o dominare un pezzo",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: fxe4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Imprigionare o dominare un pezzo",
     "q": "A quale argomento corrisponde: «Un pezzo vale quanto le case che ha a disposizione: togliergliele lo rende inutile.»?",
     "opts": [
      "Le isole di pedoni",
      "Imprigionare o dominare un pezzo",
      "Le catene di pedoni"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Imprigionare o dominare un pezzo»."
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
