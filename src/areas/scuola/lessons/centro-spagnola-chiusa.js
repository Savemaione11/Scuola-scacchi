/* Unità «Il centro della Spagnola chiusa» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "centro-spagnola-chiusa",
 "livello": 5,
 "titolo": "Il centro della Spagnola chiusa",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqk2r/2ppbppp/p1n2n2/1p2p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w kq b6 0 7",
  "orient": "w",
  "arrows": [
   [
    "a4",
    "b3"
   ]
  ],
  "hl": [
   "b3"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Il centro della Spagnola chiusa",
   "type": "theory",
   "fen": "r2q1rk1/1bp1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 w - - 1 10",
   "orient": "w",
   "arrows": [
    [
     "d2",
     "d4"
    ]
   ],
   "hl": [
    "d4"
   ],
   "html": "<p>Nella Spagnola chiusa l&#39;avanzata d5 fissa il centro: pedone bianco in d5 contro pedone nero in d6, con i pedoni e4 ed e5, se ancora presenti, bloccati. Il Bianco ha più spazio e può manovrare con calma dietro i pedoni: i Cavalli puntano all&#39;ala di Re, soprattutto alla casa f5, e le Torri arrivano per la terza traversa. Il Nero cerca controgioco sull&#39;ala di Donna con ...c4, ...b4 o aprendo la colonna c.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r2qrbk1/1b3pp1/p2p1n1p/1pp5/Pn1PP3/5N1P/1P1N1PP1/RBBQR1K1 w - c6 0 16",
   "orient": "w",
   "arrows": [
    [
     "d4",
     "d5"
    ]
   ],
   "hl": [
    "d5"
   ],
   "html": "<p>Il blocco d5-e4 contro d6-e5 somiglia a quello di un&#39;Indiana di Re chiusa, con i colori invertiti nei ruoli. Ma la posizione dei pezzi, le rotture disponibili e lo spazio sulle ali possono condurre a piani diversi. Prima di scegliere si guarda quali pedoni restano al centro, dove sono i pedoni c e quali colonne possono usare le Torri.</p><div class=\"callout\">Con d5 il centro si fissa: il Bianco ha spazio e manovra dietro i pedoni, il Nero cerca controgioco sull&#39;ala di Donna.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/2ppbppp/p1n2n2/1p2p3/B3P3/5N2/PPPP1PPP/RNBQR1K1 w kq b6 0 7",
   "answer": "b3",
   "casaVuota": true,
   "skill": "Il centro della Spagnola chiusa",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il centro della Spagnola chiusa</b>.</p>",
   "ok": "Esatto: Ab3.",
   "hint": "Con d5 il centro si fissa: il Bianco ha spazio e manovra dietro i pedoni, il Nero cerca controgioco sull&#39;ala di Donna."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r2q1rk1/1bp1bppp/p1np1n2/1p2p3/4P3/1BP2N1P/PP1P1PP1/RNBQR1K1 w - - 1 10",
   "orient": "w",
   "line": [
    "d2d4"
   ],
   "skill": "Il centro della Spagnola chiusa",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il centro della Spagnola chiusa."
   ],
   "hintSq": "d2",
   "ok": "Esatto: d4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r2qrbk1/1b3pp1/p2p1n1p/1pp5/Pn1PP3/5N1P/1P1N1PP1/RBBQR1K1 w - c6 0 16",
   "orient": "w",
   "line": [
    "d4d5"
   ],
   "skill": "Il centro della Spagnola chiusa",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "d4",
   "ok": "Esatto: d5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r2qrb1k/1b4p1/p2p1n1p/1ppP1p2/Pn2P3/1P2R2P/3N1PPN/1BBQR1K1 b - - 0 20",
   "orient": "b",
   "arrows": [
    [
     "b5",
     "a4"
    ]
   ],
   "hl": [
    "a4"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r2qrbk1/1bp2pp1/p1np1n1p/1p6/P2PP3/5N1P/1PBN1PP1/R1BQR1K1 b - - 0 14",
   "meta": "Kasparov – Karpov, 1990. Una partita che mostra bene il tema «Il centro della Spagnola chiusa»: con d5 il centro si fissa: il Bianco ha spazio e manovra dietro i pedoni, il Nero cerca controgioco sull'ala di Donna.",
   "moves": [
    "Nb4",
    "Bb1",
    "c5",
    "d5",
    "Nd7",
    "Ra3",
    "f5",
    "Rae3"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il centro della Spagnola chiusa»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r2qrb1k/1b4p1/p2p1n1p/1ppP1p2/Pn2P3/1P2R2P/3N1PPN/1BBQR1K1 b - - 0 20",
   "orient": "b",
   "line": [
    "b5a4"
   ],
   "alternative": [
    "f5e4"
   ],
   "skill": "Il centro della Spagnola chiusa",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "b5",
   "ok": "Esatto: bxa4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il centro della Spagnola chiusa",
     "q": "Quale frase descrive «Il centro della Spagnola chiusa»?",
     "opts": [
      "Case che l'avversario non può più controllare coi pedoni, dove un pezzo si installa in modo stabile.",
      "L'attacco di minoranza e le idee centrali dalla struttura più frequente delle partite di Donna.",
      "Con d5 il centro si fissa: il Bianco ha spazio e manovra dietro i pedoni, il Nero cerca controgioco sull'ala di Donna."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Il centro della Spagnola chiusa»: con d5 il centro si fissa: il Bianco ha spazio e manovra dietro i pedoni, il Nero cerca controgioco sull'ala di Donna."
    },
    {
     "type": "play",
     "fen": "r3qb1k/1b4p1/p2pr2N/3n4/Pnp1N3/6RP/1B3PP1/1B1QR1K1 b - - 0 26",
     "orient": "b",
     "line": [
      "c4c3"
     ],
     "skill": "Il centro della Spagnola chiusa",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: c3 è la scelta della partita. Il motore preferisce di poco Txh6.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "r1b2b1k/8/p2p3p/3nq1N1/Pn5Q/6RP/1p3PPK/1B2R3 b - - 3 32",
     "answer": "f6",
     "casaVuota": true,
     "skill": "Il centro della Spagnola chiusa",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Df6.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il centro della Spagnola chiusa",
     "q": "A quale argomento corrisponde: «Con d5 il centro si fissa: il Bianco ha spazio e manovra dietro i pedoni, il Nero cerca controgioco sull'ala di Donna.»?",
     "opts": [
      "Colonne aperte",
      "Il pedone isolato",
      "Il centro della Spagnola chiusa"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il centro della Spagnola chiusa»."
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
