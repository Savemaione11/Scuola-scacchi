/* Unità «Alfieri di colore opposto nel finale» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "alfieri-colore-opposto-finale",
 "livello": 5,
 "titolo": "Alfieri di colore opposto nel finale",
 "temi": [
  "endgame"
 ],
 "copertina": {
  "fen": "6k1/1p3p2/7p/p1P4P/4pb2/1PR5/1r2BKP1/8 b - - 0 32",
  "orient": "b",
  "arrows": [
   [
    "g8",
    "g7"
   ]
  ],
  "hl": [
   "g7"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Alfieri di colore opposto nel finale",
   "type": "theory",
   "fen": "8/5pk1/2R4p/p6P/6P1/1P2p3/3bB1K1/1r6 b - - 0 38",
   "orient": "b",
   "arrows": [
    [
     "b1",
     "b3"
    ]
   ],
   "hl": [
    "b3"
   ],
   "html": "<p>Con gli Alfieri di colore opposto ciascuno controlla case che l&#39;altro non può mai contendere. Senza altri pezzi questo favorisce il difensore: gli basta bloccare i pedoni avversari su case del proprio colore, e molti finali con uno o anche due pedoni in meno finiscono patta.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "R7/5pk1/5r1p/p6P/4K1P1/4p3/3bB3/8 b - - 11 44",
   "orient": "b",
   "arrows": [
    [
     "f6",
     "f2"
    ]
   ],
   "hl": [
    "f2"
   ],
   "html": "<p>Con le Torri in scacchiera il giudizio cambia. La Torre attacca pedoni di qualsiasi colore, taglia il Re ed entra nel campo avversario, e chi ha l&#39;iniziativa attacca dalle case che l&#39;Alfiere nemico non difende. Un passato protetto dal proprio Alfiere, su una casa che l&#39;Alfiere avversario non controlla, è molto difficile da fermare.</p><div class=\"callout\">Senza altri pezzi favoriscono la difesa; con le Torri in scacchiera chi ha l&#39;iniziativa attacca dove l&#39;Alfiere nemico non arriva.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "6k1/1p3p2/7p/p1P4P/4pb2/1PR5/1r2BKP1/8 b - - 0 32",
   "answer": "g7",
   "casaVuota": true,
   "skill": "Alfieri di colore opposto nel finale",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>Alfieri di colore opposto nel finale</b>.</p>",
   "ok": "Esatto: Rg7.",
   "hint": "Senza altri pezzi favoriscono la difesa; con le Torri in scacchiera chi ha l&#39;iniziativa attacca dove l&#39;Alfiere nemico non arriva."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "8/5pk1/2R4p/p6P/6P1/1P2p3/3bB1K1/1r6 b - - 0 38",
   "orient": "b",
   "line": [
    "b1b3"
   ],
   "skill": "Alfieri di colore opposto nel finale",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: Alfieri di colore opposto nel finale."
   ],
   "hintSq": "b1",
   "ok": "Esatto: Txb3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "R7/5pk1/5r1p/p6P/4K1P1/4p3/3bB3/8 b - - 11 44",
   "orient": "b",
   "line": [
    "f6f2"
   ],
   "alternative": [
    "f6e6",
    "f6d6"
   ],
   "skill": "Alfieri di colore opposto nel finale",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f6",
   "ok": "Esatto: Tf2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "8/R4p2/3b1k1p/p3r2P/5KP1/4p3/4B3/8 w - - 32 55",
   "orient": "w",
   "arrows": [
    [
     "f4",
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
   "start": "8/5pk1/R3r2p/p6P/5KP1/4p3/3bB3/8 w - - 8 43",
   "meta": "Botvinnik – Gligoric, 1964. Una partita che mostra bene il tema «Alfieri di colore opposto nel finale»: senza altri pezzi favoriscono la difesa; con le Torri in scacchiera chi ha l'iniziativa attacca dove l'Alfiere nemico non arriva.",
   "moves": [
    "Ra8",
    "Rf6+",
    "Ke4",
    "Rf2",
    "Kd3",
    "Kf6",
    "Rh8",
    "Kg7"
   ],
   "note": {
    "4": "Una scelta tipica del tema «Alfieri di colore opposto nel finale»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "8/R4p2/3b1k1p/p3r2P/5KP1/4p3/4B3/8 w - - 32 55",
   "orient": "w",
   "line": [
    "f4f3"
   ],
   "alternative": [
    "a7a6"
   ],
   "skill": "Alfieri di colore opposto nel finale",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "f4",
   "ok": "Esatto: Rf3 è la scelta della partita. Il motore preferisce di poco Ta6 (vale anche quella)."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Alfieri di colore opposto nel finale",
     "q": "Quale frase descrive «Alfieri di colore opposto nel finale»?",
     "opts": [
      "Attività della Torre, taglio del Re e pedone passato lontano: le regole di buon senso dei finali più frequenti.",
      "Senza altri pezzi favoriscono la difesa; con le Torri in scacchiera chi ha l'iniziativa attacca dove l'Alfiere nemico non arriva.",
      "L'Alfiere cattivo è limitato dai propri pedoni su case del suo colore: è una restrizione, non una condanna."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Alfieri di colore opposto nel finale»: senza altri pezzi favoriscono la difesa; con le Torri in scacchiera chi ha l'iniziativa attacca dove l'Alfiere nemico non arriva."
    },
    {
     "type": "play",
     "fen": "8/5R2/2r2k1p/p6P/1bB3P1/4pK2/8/8 b - - 0 65",
     "orient": "b",
     "line": [
      "f6e5"
     ],
     "alternative": [
      "f6g5"
     ],
     "skill": "Alfieri di colore opposto nel finale",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Re5 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "4R3/8/7p/p3b2P/3k2P1/4p3/1r2B3/5K2 b - - 18 74",
     "answer": "f6",
     "casaVuota": true,
     "skill": "Alfieri di colore opposto nel finale",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Af6.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Alfieri di colore opposto nel finale",
     "q": "A quale argomento corrisponde: «Senza altri pezzi favoriscono la difesa; con le Torri in scacchiera chi ha l'iniziativa attacca dove l'Alfiere nemico non arriva.»?",
     "opts": [
      "Creare un passato lontano",
      "Alfieri di colore opposto nel finale",
      "Finali di Donna"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Alfieri di colore opposto nel finale»."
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
