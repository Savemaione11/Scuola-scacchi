/* Unità «La struttura Scheveningen» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "struttura-scheveningen",
 "livello": 5,
 "titolo": "La struttura Scheveningen",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbqkb1r/1p3ppp/p2ppn2/8/3NPP2/2N5/PPP3PP/R1BQKB1R w KQkq - 0 7",
  "orient": "w",
  "arrows": [
   [
    "f1",
    "e2"
   ]
  ],
  "hl": [
   "e2"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "La struttura Scheveningen",
   "type": "theory",
   "fen": "r2q1rk1/1p1bbppp/p1nppn2/8/P3PP2/1NN1B3/1PP1B1PP/R2Q1RK1 b - - 6 11",
   "orient": "b",
   "arrows": [
    [
     "c6",
     "a5"
    ]
   ],
   "hl": [
    "a5"
   ],
   "html": "<p>Nella struttura Scheveningen i pedoni neri in d6 ed e6 fronteggiano il pedone bianco in e4, dopo la scomparsa del pedone c nero e del pedone d bianco. È un centro piccolo ma solido, che lascia al Nero la scelta del momento per rompere con ...d5 o ...e5 o per premere sulla colonna c. Il Bianco ha più spazio e di solito cerca l&#39;attacco con f4 ed e5, o con g4.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r3nrk1/1pq1bppp/p1bpp3/4P3/P2B1P2/2N5/1PPQB1PP/R4RK1 w - - 4 16",
   "orient": "w",
   "arrows": [
    [
     "d2",
     "e3"
    ]
   ],
   "hl": [
    "e3"
   ],
   "html": "<p>L&#39;avanzata e5 guadagna tempo contro il Cavallo f6 e apre diagonali, ma il pedone che avanza si allontana dalla propria base: se il Nero scambia in e5 e il Bianco riprende con il pedone f, il pedone e5 resta isolato e va sostenuto dai pezzi.</p><div class=\"callout\">Pedoni neri in d6 ed e6 contro e4: centro piccolo ma solido, il Bianco attacca con f4 ed e5 o con g4.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbqkb1r/1p3ppp/p2ppn2/8/3NPP2/2N5/PPP3PP/R1BQKB1R w KQkq - 0 7",
   "answer": "e2",
   "casaVuota": true,
   "skill": "La struttura Scheveningen",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>la struttura Scheveningen</b>.</p>",
   "ok": "Esatto: Ae2.",
   "hint": "Pedoni neri in d6 ed e6 contro e4: centro piccolo ma solido, il Bianco attacca con f4 ed e5 o con g4."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r2q1rk1/1p1bbppp/p1nppn2/8/P3PP2/1NN1B3/1PP1B1PP/R2Q1RK1 b - - 6 11",
   "orient": "b",
   "line": [
    "c6a5"
   ],
   "alternative": [
    "b7b6"
   ],
   "skill": "La struttura Scheveningen",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: la struttura Scheveningen."
   ],
   "hintSq": "c6",
   "ok": "Esatto: Ca5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r3nrk1/1pq1bppp/p1bpp3/4P3/P2B1P2/2N5/1PPQB1PP/R4RK1 w - - 4 16",
   "orient": "w",
   "line": [
    "d2e3"
   ],
   "alternative": [
    "a1d1"
   ],
   "skill": "La struttura Scheveningen",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "d2",
   "ok": "Esatto: De3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "3r1rk1/1pq2pnp/p3p1p1/4P3/P2PQ1P1/8/1P2B2P/R4R1K b - - 0 23",
   "orient": "b",
   "arrows": [
    [
     "c7",
     "b6"
    ]
   ],
   "hl": [
    "b6"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r3nrk1/1p1bbppp/p2pp3/q3P3/P4P2/2N1B3/1PPQB1PP/R4RK1 b - - 1 14",
   "meta": "Anand – Ponomariov, 2009. Una partita che mostra bene il tema «La struttura Scheveningen»: pedoni neri in d6 ed e6 contro e4: centro piccolo ma solido, il Bianco attacca con f4 ed e5 o con g4.",
   "moves": [
    "Qc7",
    "Bd4",
    "Bc6",
    "Qe3",
    "dxe5",
    "fxe5",
    "g6",
    "Ne4"
   ],
   "note": {
    "4": "Una scelta tipica del tema «la struttura Scheveningen»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "3r1rk1/1pq2pnp/p3p1p1/4P3/P2PQ1P1/8/1P2B2P/R4R1K b - - 0 23",
   "orient": "b",
   "line": [
    "c7b6"
   ],
   "skill": "La struttura Scheveningen",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "c7",
   "ok": "Esatto: Db6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "La struttura Scheveningen",
     "q": "Quale frase descrive «La struttura Scheveningen»?",
     "opts": [
      "Come occuparle con le Torri, raddoppiarle e penetrare alla settima traversa.",
      "Forza e debolezza del pedone di donna isolato: quando giocare per l'attacco e quando puntare al finale.",
      "Pedoni neri in d6 ed e6 contro e4: centro piccolo ma solido, il Bianco attacca con f4 ed e5 o con g4."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «La struttura Scheveningen»: pedoni neri in d6 ed e6 contro e4: centro piccolo ma solido, il Bianco attacca con f4 ed e5 o con g4."
    },
    {
     "type": "play",
     "fen": "5rk1/3R1pnp/4p1p1/p3P3/q2PQ1PP/8/4B3/3R3K b - - 0 29",
     "orient": "b",
     "line": [
      "a4d7"
     ],
     "skill": "La struttura Scheveningen",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Dxd7 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "3r2k1/5p1p/6p1/R2pP2P/3n2P1/8/6B1/7K b - - 3 35",
     "answer": "c6",
     "casaVuota": true,
     "skill": "La struttura Scheveningen",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Cc6.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "La struttura Scheveningen",
     "q": "A quale argomento corrisponde: «Pedoni neri in d6 ed e6 contro e4: centro piccolo ma solido, il Bianco attacca con f4 ed e5 o con g4.»?",
     "opts": [
      "Valutare una posizione",
      "Il blocco del pedone passato",
      "La struttura Scheveningen"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «La struttura Scheveningen»."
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
