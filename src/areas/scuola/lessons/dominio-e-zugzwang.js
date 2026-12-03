/* Unità «Dominio e zugzwang» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "dominio-e-zugzwang",
 "livello": 5,
 "titolo": "Dominio e zugzwang",
 "temi": [
  "endgame"
 ],
 "copertina": {
  "fen": "4r1k1/p4p1p/1p3np1/8/8/1B4P1/PP3PKP/4R3 w - - 1 28",
  "orient": "w",
  "arrows": [
   [
    "e1",
    "e8"
   ]
  ],
  "hl": [
   "e8"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Dominio e zugzwang",
   "type": "theory",
   "fen": "5k2/p1n2p1p/1p4p1/8/4K3/1B4P1/PP3P1P/8 w - - 4 31",
   "orient": "w",
   "arrows": [
    [
     "h2",
     "h4"
    ]
   ],
   "hl": [
    "h4"
   ],
   "html": "<p>Un pezzo è dominato quando quasi tutte le sue case utili sono controllate dall&#39;avversario: non è immobile, ma le sue mosse non ottengono nulla. Lo zugzwang è più preciso: l&#39;obbligo di muovere peggiora la posizione, e se si potesse passare la difesa reggerebbe. Non vanno confusi, né ogni posizione scomoda è uno zugzwang.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "8/p1n1kp2/1p4pp/4K3/2B2PPP/8/PP6/8 b - - 2 35",
   "orient": "b",
   "arrows": [
    [
     "f7",
     "f6"
    ]
   ],
   "hl": [
    "f6"
   ],
   "html": "<p>Nei finali Alfiere contro Cavallo l&#39;Alfiere domina il Cavallo da lontano: toglie più case insieme senza esporsi. Inoltre il Cavallo fatica a fermare due passati lontani tra loro. Chi ha l&#39;Alfiere cerca quindi di ridurre il Cavallo a una spola avanti e indietro e di creare passati su entrambe le ali.</p><div class=\"callout\">Un pezzo dominato ha case ma nessuna utile; lo zugzwang è l&#39;obbligo di muovere che peggiora: non vanno confusi.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "4r1k1/p4p1p/1p3np1/8/8/1B4P1/PP3PKP/4R3 w - - 1 28",
   "answer": "e8",
   "casaVuota": false,
   "skill": "Dominio e zugzwang",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>dominio e zugzwang</b>.</p>",
   "ok": "Esatto: Txe8+.",
   "hint": "Un pezzo dominato ha case ma nessuna utile; lo zugzwang è l&#39;obbligo di muovere che peggiora: non vanno confusi."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "5k2/p1n2p1p/1p4p1/8/4K3/1B4P1/PP3P1P/8 w - - 4 31",
   "orient": "w",
   "line": [
    "h2h4"
   ],
   "alternative": [
    "g3g4",
    "e4e5"
   ],
   "skill": "Dominio e zugzwang",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: dominio e zugzwang."
   ],
   "hintSq": "h2",
   "ok": "Esatto: h4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "8/p1n1kp2/1p4pp/4K3/2B2PPP/8/PP6/8 b - - 2 35",
   "orient": "b",
   "line": [
    "f7f6"
   ],
   "alternative": [
    "b6b5"
   ],
   "skill": "Dominio e zugzwang",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f7",
   "ok": "Esatto: f6+ è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "4n3/p5k1/1p2B2p/4K1pP/6P1/8/PP6/8 b - - 5 41",
   "orient": "b",
   "arrows": [
    [
     "e8",
     "f6"
    ]
   ],
   "hl": [
    "f6"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "8/p1n2p2/1p3kpp/8/2B1KP1P/6P1/PP6/8 w - - 2 34",
   "meta": "Benko – Parma, 1964. Una partita che mostra bene il tema «Dominio e zugzwang»: un pezzo dominato ha case ma nessuna utile; lo zugzwang è l'obbligo di muovere che peggiora: non vanno confusi.",
   "moves": [
    "g4",
    "Ke7",
    "Ke5",
    "f6+",
    "Ke4",
    "Kf8",
    "h5",
    "g5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «dominio e zugzwang»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "4n3/p5k1/1p2B2p/4K1pP/6P1/8/PP6/8 b - - 5 41",
   "orient": "b",
   "line": [
    "e8f6"
   ],
   "alternative": [
    "e8c7"
   ],
   "skill": "Dominio e zugzwang",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "e8",
   "ok": "Esatto: Cf6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Dominio e zugzwang",
     "q": "Quale frase descrive «Dominio e zugzwang»?",
     "opts": [
      "Un pezzo dominato ha case ma nessuna utile; lo zugzwang è l'obbligo di muovere che peggiora: non vanno confusi.",
      "Opposizione a distanza, triangolazione, case chiave e la regola dello zugzwang nei finali di soli pedoni.",
      "Nel finale il Re diventa un pezzo d'attacco: si porta al centro e poi dove c'è lavoro da fare."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Dominio e zugzwang»: un pezzo dominato ha case ma nessuna utile; lo zugzwang è l'obbligo di muovere che peggiora: non vanno confusi."
    },
    {
     "type": "play",
     "fen": "4n3/p5k1/1p2K2p/1P4pP/P3B1P1/8/8/8 b - - 6 47",
     "orient": "b",
     "line": [
      "e8f6"
     ],
     "skill": "Dominio e zugzwang",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Cf6 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "6n1/8/Kp5p/1Pk3pP/P5P1/5B2/8/8 b - - 2 53",
     "answer": "f6",
     "casaVuota": true,
     "skill": "Dominio e zugzwang",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Cf6.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Dominio e zugzwang",
     "q": "A quale argomento corrisponde: «Un pezzo dominato ha case ma nessuna utile; lo zugzwang è l'obbligo di muovere che peggiora: non vanno confusi.»?",
     "opts": [
      "Dominio e zugzwang",
      "Finali di Torre pratici",
      "Finali di pedoni avanzati"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Dominio e zugzwang»."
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
