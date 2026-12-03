/* Unità «Il pedone passato protetto» (livello 4) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "pedone-passato-protetto",
 "livello": 4,
 "titolo": "Il pedone passato protetto",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbqk2r/pp3ppp/4pn2/2pp4/2PP4/P1P1P3/5PPP/R1BQKBNR w KQkq c6 0 7",
  "orient": "w",
  "arrows": [
   [
    "c4",
    "d5"
   ]
  ],
  "hl": [
   "d5"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Il pedone passato protetto",
   "type": "theory",
   "fen": "rn1q1rk1/p4ppp/Bp3n2/2pp4/3P4/P1P1P3/4NPPP/R1BQ1RK1 b - - 0 11",
   "orient": "b",
   "arrows": [
    [
     "b8",
     "a6"
    ]
   ],
   "hl": [
    "a6"
   ],
   "html": "<p>Un pedone passato non ha pedoni avversari davanti né sulle colonne vicine. Se è difeso da un altro pedone si dice protetto, e la differenza è grande: non ha bisogno di pezzi che lo accudiscano e conserva il valore anche nel finale.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "rn2r1k1/p2q1ppp/1p3n2/3p4/P1pP4/2P1P3/1BQ1NPPP/R4RK1 w - - 2 16",
   "orient": "w",
   "arrows": [
    [
     "a1",
     "e1"
    ]
   ],
   "hl": [
    "e1"
   ],
   "html": "<p>Un pedone passato si fabbrica, di solito mobilitando una maggioranza. Funziona in due modi: minaccia di andare a promozione e costringe l&#39;avversario a bloccarlo con un pezzo, che così resta legato. Chi difende deve bloccarlo subito con un pezzo che non soffre su quella casa e cercare gioco su un altro settore.</p><div class=\"callout\">Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l&#39;avversario a bloccarlo.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbqk2r/pp3ppp/4pn2/2pp4/2PP4/P1P1P3/5PPP/R1BQKBNR w KQkq c6 0 7",
   "answer": "d5",
   "casaVuota": false,
   "skill": "Il pedone passato protetto",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il pedone passato protetto</b>.</p>",
   "ok": "Esatto: cxd5.",
   "hint": "Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l&#39;avversario a bloccarlo."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "rn1q1rk1/p4ppp/Bp3n2/2pp4/3P4/P1P1P3/4NPPP/R1BQ1RK1 b - - 0 11",
   "orient": "b",
   "line": [
    "b8a6"
   ],
   "skill": "Il pedone passato protetto",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il pedone passato protetto."
   ],
   "hintSq": "b8",
   "ok": "Esatto: Cxa6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "rn2r1k1/p2q1ppp/1p3n2/3p4/P1pP4/2P1P3/1BQ1NPPP/R4RK1 w - - 2 16",
   "orient": "w",
   "line": [
    "a1e1"
   ],
   "alternative": [
    "e2g3",
    "e2f4"
   ],
   "skill": "Il pedone passato protetto",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "a1",
   "ok": "Esatto: Tae1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r3r1k1/p2n3p/1p3Pp1/3p4/q1pP1P2/1nP3N1/1B3QPP/4RRK1 b - - 0 23",
   "orient": "b",
   "arrows": [
    [
     "d7",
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
   "start": "r3r1k1/p2q1ppp/np3n2/2pp4/P2P4/2PQP3/1B2NPPP/R4RK1 b - - 2 14",
   "meta": "Botvinnik – Capablanca, 1938. Una partita che mostra bene il tema «Il pedone passato protetto»: un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo.",
   "moves": [
    "c4",
    "Qc2",
    "Nb8",
    "Rae1",
    "Nc6",
    "Ng3",
    "Na5",
    "f3"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il pedone passato protetto»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r3r1k1/p2n3p/1p3Pp1/3p4/q1pP1P2/1nP3N1/1B3QPP/4RRK1 b - - 0 23",
   "orient": "b",
   "line": [
    "d7f6"
   ],
   "skill": "Il pedone passato protetto",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "d7",
   "ok": "Esatto: Cxf6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il pedone passato protetto",
     "q": "Quale frase descrive «Il pedone passato protetto»?",
     "opts": [
      "L'attacco di minoranza e le idee centrali dalla struttura più frequente delle partite di Donna.",
      "Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo.",
      "Case che l'avversario non può più controllare coi pedoni, dove un pezzo si installa in modo stabile."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Il pedone passato protetto»: un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo."
    },
    {
     "type": "play",
     "fen": "8/p5kp/1p2Pnp1/3p4/q1pP4/1nP3N1/1B3QPP/6K1 w - - 1 28",
     "orient": "w",
     "line": [
      "f2f4"
     ],
     "skill": "Il pedone passato protetto",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Df4 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "8/p5kp/1p2Pn2/3p2Qp/2pP4/qnP5/6PP/6K1 b - - 1 32",
     "answer": "f8",
     "casaVuota": true,
     "skill": "Il pedone passato protetto",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Rf8.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il pedone passato protetto",
     "q": "A quale argomento corrisponde: «Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo.»?",
     "opts": [
      "Il pedone isolato",
      "Il pedone passato protetto",
      "Colonne aperte"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il pedone passato protetto»."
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
