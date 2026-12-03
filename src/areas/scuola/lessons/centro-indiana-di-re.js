/* Unità «Il centro nell'Indiana di Re» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "centro-indiana-di-re",
 "livello": 5,
 "titolo": "Il centro nell'Indiana di Re",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbq1rk1/ppp2pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R w KQ e6 0 7",
  "orient": "w",
  "arrows": [
   [
    "c1",
    "e3"
   ]
  ],
  "hl": [
   "e3"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Il centro nell'Indiana di Re",
   "type": "theory",
   "fen": "r1bqr1k1/pp3pbp/2n2np1/3p4/2PN4/2N2P2/PP2BBPP/R2Q1RK1 w - - 2 13",
   "orient": "w",
   "arrows": [
    [
     "c4",
     "c5"
    ]
   ],
   "hl": [
    "c5"
   ],
   "html": "<p>L&#39;Indiana di Re non ha un solo centro. Se il Bianco avanza d5 contro il pedone nero e5, il centro è bloccato e ognuno gioca dove puntano i suoi pedoni: il Bianco, con la catena e4-d5, sull&#39;ala di Donna con b4 e c5; il Nero, con la catena d6-e5, sull&#39;ala di Re con ...f5. Se il Nero scambia con ...exd4, il centro si apre e contano lo sviluppo, la colonna e e la rottura ...d5.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r3r1k1/pp3pbp/2n3p1/2Pp2qn/3N4/2N2PPb/PP2BB1P/R2QR1K1 w - - 3 16",
   "orient": "w",
   "arrows": [
    [
     "d4",
     "b5"
    ]
   ],
   "hl": [
    "b5"
   ],
   "html": "<p>Prima di scegliere un piano si guarda quali pedoni sono a contatto e dove possono entrare i pezzi. Un piano adatto al centro chiuso può smettere di funzionare quando il centro si apre, e viceversa. Sicurezza del Re, linee disponibili e tempo necessario vanno rivalutati.</p><div class=\"callout\">Non c&#39;è un solo centro: con d5 si chiude e ognuno gioca dove puntano i pedoni; con ...exd4 si apre e contano sviluppo e ...d5.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbq1rk1/ppp2pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R w KQ e6 0 7",
   "answer": "e3",
   "casaVuota": true,
   "skill": "Il centro nell'Indiana di Re",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il centro nell&#39;indiana di re</b>.</p>",
   "ok": "Esatto: Ae3.",
   "hint": "Non c&#39;è un solo centro: con d5 si chiude e ognuno gioca dove puntano i pedoni; con ...exd4 si apre e contano sviluppo e ...d5."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bqr1k1/pp3pbp/2n2np1/3p4/2PN4/2N2P2/PP2BBPP/R2Q1RK1 w - - 2 13",
   "orient": "w",
   "line": [
    "c4c5"
   ],
   "alternative": [
    "d1d2",
    "a1c1"
   ],
   "skill": "Il centro nell'Indiana di Re",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il centro nell&#39;indiana di re."
   ],
   "hintSq": "c4",
   "ok": "Esatto: c5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r3r1k1/pp3pbp/2n3p1/2Pp2qn/3N4/2N2PPb/PP2BB1P/R2QR1K1 w - - 3 16",
   "orient": "w",
   "line": [
    "d4b5"
   ],
   "alternative": [
    "c3b5"
   ],
   "skill": "Il centro nell'Indiana di Re",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "d4",
   "ok": "Esatto: Cdb5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "3r2k1/pp3p1p/2nN2p1/2Pp2qn/8/2N1rPPb/PP2BK1P/R1Q1R3 b - - 1 20",
   "orient": "b",
   "arrows": [
    [
     "d5",
     "d4"
    ]
   ],
   "hl": [
    "d4"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1bqr1k1/pp3pbp/2n3p1/2Pp3n/3N4/2N2PP1/PP2BB1P/R2Q1RK1 b - - 0 14",
   "meta": "Gelfand – Topalov, 1997. Una partita che mostra bene il tema «Il centro nell'Indiana di Re»: non c'è un solo centro: con d5 si chiude e ognuno gioca dove puntano i pedoni; con ...exd4 si apre e contano sviluppo e ...d5.",
   "moves": [
    "Bh3",
    "Re1",
    "Qg5",
    "Ndb5",
    "Rad8",
    "Nd6",
    "Bd4",
    "Qc1"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il centro nell'Indiana di Re»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "3r2k1/pp3p1p/2nN2p1/2Pp2qn/8/2N1rPPb/PP2BK1P/R1Q1R3 b - - 1 20",
   "orient": "b",
   "line": [
    "d5d4"
   ],
   "skill": "Il centro nell'Indiana di Re",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "d5",
   "ok": "Esatto: d4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il centro nell'Indiana di Re",
     "q": "Quale frase descrive «Il centro nell'Indiana di Re»?",
     "opts": [
      "L'attacco di minoranza e le idee centrali dalla struttura più frequente delle partite di Donna.",
      "Non c'è un solo centro: con d5 si chiude e ognuno gioca dove puntano i pedoni; con ...exd4 si apre e contano sviluppo e ...d5.",
      "Case che l'avversario non può più controllare coi pedoni, dove un pezzo si installa in modo stabile."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Il centro nell'Indiana di Re»: non c'è un solo centro: con d5 si chiude e ognuno gioca dove puntano i pedoni; con ...exd4 si apre e contano sviluppo e ...d5."
    },
    {
     "type": "play",
     "fen": "3r2k1/pp3p1p/2n3p1/2Pq3n/3pN3/5PPb/PP2RK1P/R1QN4 b - - 2 23",
     "orient": "b",
     "line": [
      "c6e5"
     ],
     "skill": "Il centro nell'Indiana di Re",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Ce5 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "4R3/pp3pk1/6pp/2P1n2n/4N2Q/5PPb/Ppq2K1P/3R4 w - - 3 31",
     "answer": "d2",
     "casaVuota": true,
     "skill": "Il centro nell'Indiana di Re",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Td2.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il centro nell'Indiana di Re",
     "q": "A quale argomento corrisponde: «Non c'è un solo centro: con d5 si chiude e ognuno gioca dove puntano i pedoni; con ...exd4 si apre e contano sviluppo e ...d5.»?",
     "opts": [
      "Il pedone isolato",
      "Il centro nell'Indiana di Re",
      "Colonne aperte"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il centro nell'Indiana di Re»."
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
