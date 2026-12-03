/* Unità «Il centro chiuso» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "centro-chiuso",
 "livello": 5,
 "titolo": "Il centro chiuso",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbq1rk1/ppp2pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R w KQ e6 0 7",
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
   "title": "Il centro chiuso",
   "type": "theory",
   "fen": "r1bq1r1k/ppp3bp/2np1pp1/3Pp3/2P1P1n1/2N2N2/PP2BPPP/R1BQ1RK1 b - - 0 11",
   "orient": "b",
   "arrows": [
    [
     "c6",
     "e7"
    ]
   ],
   "hl": [
    "e7"
   ],
   "html": "<p>Il centro è chiuso quando le catene di pedoni si bloccano a vicenda, per esempio d5 ed e4 contro d6 ed e5. I pezzi attraversano il centro a fatica, il gioco si sposta sulle ali e c&#39;è tempo per manovrare. La regola classica dice che ognuno attacca sull&#39;ala verso cui puntano i suoi pedoni: con d5 ed e4 il Bianco attacca sul lato di Donna con c4-c5, il Nero sull&#39;ala di Re con ...f5.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r2q1rnk/ppp3b1/3p2pp/3Pp3/2P1P3/2N1BbQ1/PP4PP/R4RK1 w - - 0 19",
   "orient": "w",
   "arrows": [
    [
     "f1",
     "f3"
    ]
   ],
   "hl": [
    "f3"
   ],
   "html": "<p>Ma la corsa non è automatica. Prima di lanciarla conviene ridurre il controgioco avversario, scambiando i pezzi che attaccheranno o il pedone che guida la sua rottura. E il centro chiuso può aprirsi: uno scambio di pedoni o un&#39;avanzata centrale lo trasforma, e allora comandano i pezzi meglio piazzati.</p><div class=\"callout\">Con le catene bloccate il gioco passa alle ali: ognuno attacca dove puntano i suoi pedoni, ma il centro può riaprirsi.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbq1rk1/ppp2pbp/3p1np1/4p3/2PPP3/2N2N2/PP2BPPP/R1BQK2R w KQ e6 0 7",
   "answer": "g1",
   "casaVuota": true,
   "skill": "Il centro chiuso",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il centro chiuso</b>.</p>",
   "ok": "Esatto: O-O.",
   "hint": "Con le catene bloccate il gioco passa alle ali: ognuno attacca dove puntano i suoi pedoni, ma il centro può riaprirsi."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bq1r1k/ppp3bp/2np1pp1/3Pp3/2P1P1n1/2N2N2/PP2BPPP/R1BQ1RK1 b - - 0 11",
   "orient": "b",
   "line": [
    "c6e7"
   ],
   "alternative": [
    "c6b8"
   ],
   "skill": "Il centro chiuso",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il centro chiuso."
   ],
   "hintSq": "c6",
   "ok": "Esatto: Ce7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r2q1rnk/ppp3b1/3p2pp/3Pp3/2P1P3/2N1BbQ1/PP4PP/R4RK1 w - - 0 19",
   "orient": "w",
   "line": [
    "f1f3"
   ],
   "skill": "Il centro chiuso",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f1",
   "ok": "Esatto: Txf3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r7/2pq2bk/p1pp1npp/3Pp3/1P2P3/2N1BQ2/P5PP/2R3K1 w - - 0 25",
   "orient": "w",
   "arrows": [
    [
     "d5",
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
   "start": "r1bq1rnk/ppp3b1/3p2pp/3Pp3/2P1P3/2N1BN2/PP4PP/R3QRK1 b - - 3 17",
   "meta": "Reshevsky – Najdorf, 1953. Una partita che mostra bene il tema «Il centro chiuso»: con le catene bloccate il gioco passa alle ali: ognuno attacca dove puntano i suoi pedoni, ma il centro può riaprirsi.",
   "moves": [
    "Bg4",
    "Qg3",
    "Bxf3",
    "Rxf3",
    "Rxf3",
    "Qxf3",
    "Qd7",
    "c5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il centro chiuso»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r7/2pq2bk/p1pp1npp/3Pp3/1P2P3/2N1BQ2/P5PP/2R3K1 w - - 0 25",
   "orient": "w",
   "line": [
    "d5c6"
   ],
   "skill": "Il centro chiuso",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "d5",
   "ok": "Esatto: dxc6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il centro chiuso",
     "q": "Quale frase descrive «Il centro chiuso»?",
     "opts": [
      "Una diagonale di pedoni che si difendono: si attacca dalla parte verso cui punta e si colpisce la base.",
      "Meno isole significano struttura migliore, ma spesso le isole sono il prezzo di un vantaggio altrove.",
      "Con le catene bloccate il gioco passa alle ali: ognuno attacca dove puntano i suoi pedoni, ma il centro può riaprirsi."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Il centro chiuso»: con le catene bloccate il gioco passa alle ali: ognuno attacca dove puntano i suoi pedoni, ma il centro può riaprirsi."
    },
    {
     "type": "play",
     "fen": "r7/2p3bk/1PPp1npp/4p3/1q2P3/2N1B2P/4Q1PK/2R5 b - - 0 32",
     "orient": "b",
     "line": [
      "c7b6"
     ],
     "skill": "Il centro chiuso",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: cxb6 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "4n3/NQr3bk/3pq1pp/4p3/4P3/4B2P/6PK/2R5 w - - 0 40",
     "answer": "c7",
     "casaVuota": false,
     "skill": "Il centro chiuso",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Txc7.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il centro chiuso",
     "q": "A quale argomento corrisponde: «Con le catene bloccate il gioco passa alle ali: ognuno attacca dove puntano i suoi pedoni, ma il centro può riaprirsi.»?",
     "opts": [
      "Le maggioranze di pedoni",
      "I complessi di colore",
      "Il centro chiuso"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il centro chiuso»."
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
