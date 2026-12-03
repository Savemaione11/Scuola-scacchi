/* Unità «Dominare una casa centrale» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "dominio-casa-centrale",
 "livello": 5,
 "titolo": "Dominare una casa centrale",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbq1rk1/ppp1nppp/8/3p4/1b1P4/2NB4/PPP1NPPP/R1BQK2R w KQ - 4 7",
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
   "title": "Dominare una casa centrale",
   "type": "theory",
   "fen": "rn1q1rk1/pp2nppp/6b1/2bp4/5N2/3B1P2/PPP1N1PP/R1B1QRK1 w - - 0 13",
   "orient": "w",
   "arrows": [
    [
     "g1",
     "h1"
    ]
   ],
   "hl": [
    "h1"
   ],
   "html": "<p>Dominare una casa centrale significa installarvi un pezzo che l&#39;avversario non può scacciare con un pedone. Dal centro un pezzo raggiunge le due ali, e un pezzo ben piazzato su e3, e5, d4 o d5 limita tutto l&#39;esercito nemico. Non deve essere per forza un Cavallo.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r5k1/1p3pp1/1qn3p1/p4n2/2Pp1P2/P2BrR2/1P3QPP/R5NK b - - 3 23",
   "orient": "b",
   "arrows": [
    [
     "a8",
     "e8"
    ]
   ],
   "hl": [
    "e8"
   ],
   "html": "<p>Servono due cose: che nessun pedone avversario possa contendere la casa e un appoggio proprio, quasi sempre un pedone, che permetta di riprendere se il pezzo viene scambiato. Un pezzo centrale raramente vince da solo: la sua forza sta in ciò che impedisce, perché i pezzi avversari devono sorvegliarlo e perdono libertà mentre si prepara l&#39;attacco altrove.</p><div class=\"callout\">Un pezzo installato al centro dove nessun pedone lo scaccia limita tutto l&#39;esercito avversario.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbq1rk1/ppp1nppp/8/3p4/1b1P4/2NB4/PPP1NPPP/R1BQK2R w KQ - 4 7",
   "answer": "g1",
   "casaVuota": true,
   "skill": "Dominare una casa centrale",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>dominare una casa centrale</b>.</p>",
   "ok": "Esatto: O-O.",
   "hint": "Un pezzo installato al centro dove nessun pedone lo scaccia limita tutto l&#39;esercito avversario."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "rn1q1rk1/pp2nppp/6b1/2bp4/5N2/3B1P2/PPP1N1PP/R1B1QRK1 w - - 0 13",
   "orient": "w",
   "line": [
    "g1h1"
   ],
   "skill": "Dominare una casa centrale",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: dominare una casa centrale."
   ],
   "hintSq": "g1",
   "ok": "Esatto: Rh1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r5k1/1p3pp1/1qn3p1/p4n2/2Pp1P2/P2BrR2/1P3QPP/R5NK b - - 3 23",
   "orient": "b",
   "line": [
    "a8e8"
   ],
   "alternative": [
    "a8d8"
   ],
   "skill": "Dominare una casa centrale",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "a8",
   "ok": "Esatto: Tae8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "4r1k1/1p3pp1/2n3p1/p1P2P2/3pq3/P4r2/1P3QPP/2R3NK w - - 0 31",
   "orient": "w",
   "arrows": [
    [
     "g1",
     "f3"
    ]
   ],
   "hl": [
    "f3"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r3r1k1/1p3pp1/1qn3p1/p4n2/2Pp1P2/P2B1R2/1P1QN1PP/R6K w - a6 0 22",
   "meta": "Yates – Nimzowitsch, 1926. Una partita che mostra bene il tema «Dominare una casa centrale»: un pezzo installato al centro dove nessun pedone lo scaccia limita tutto l'esercito avversario.",
   "moves": [
    "Ng1",
    "Re3",
    "Qf2",
    "Rae8",
    "Rd1",
    "Qb3",
    "Rd2",
    "Nd6"
   ],
   "note": {
    "4": "Una scelta tipica del tema «dominare una casa centrale»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "4r1k1/1p3pp1/2n3p1/p1P2P2/3pq3/P4r2/1P3QPP/2R3NK w - - 0 31",
   "orient": "w",
   "line": [
    "g1f3"
   ],
   "skill": "Dominare una casa centrale",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "g1",
   "ok": "Esatto: Cxf3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Dominare una casa centrale",
     "q": "Quale frase descrive «Dominare una casa centrale»?",
     "opts": [
      "Un pezzo installato al centro dove nessun pedone lo scaccia limita tutto l'esercito avversario.",
      "Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo.",
      "Un pedone spinto in territorio nemico che non si riesce a eliminare: vale per le case che controlla."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Dominare una casa centrale»: un pezzo installato al centro dove nessun pedone lo scaccia limita tutto l'esercito avversario."
    },
    {
     "type": "play",
     "fen": "4r1k1/1p3pp1/6p1/2P2q2/3Q4/3n1N2/2R3PP/7K b - - 2 35",
     "orient": "b",
     "line": [
      "e8c8"
     ],
     "alternative": [
      "d3e1"
     ],
     "skill": "Dominare una casa centrale",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Tc8 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "5rk1/5pp1/1p4p1/1Qn3N1/7P/1R4P1/7K/5q2 b - - 6 47",
     "answer": "f2",
     "casaVuota": true,
     "skill": "Dominare una casa centrale",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Df2+.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Dominare una casa centrale",
     "q": "A quale argomento corrisponde: «Un pezzo installato al centro dove nessun pedone lo scaccia limita tutto l'esercito avversario.»?",
     "opts": [
      "Dominare una casa centrale",
      "Le catene di pedoni",
      "Le isole di pedoni"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Dominare una casa centrale»."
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
