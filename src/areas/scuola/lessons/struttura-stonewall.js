/* Unità «La struttura Stonewall» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "struttura-stonewall",
 "livello": 5,
 "titolo": "La struttura Stonewall",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbq1rk1/pp2b1pp/2p1pn2/3p1pB1/2PP4/2N2NP1/PP2PPBP/R2Q1RK1 b - - 1 8",
  "orient": "b",
  "arrows": [
   [
    "b8",
    "d7"
   ]
  ],
  "hl": [
   "d7"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "La struttura Stonewall",
   "type": "theory",
   "fen": "r1b1qr1k/pp1n2p1/2p1pb1p/3p1p2/2PP4/4PNP1/PPQ1NPBP/R4RK1 w - - 0 13",
   "orient": "w",
   "arrows": [
    [
     "c4",
     "d5"
    ]
   ],
   "hl": [
    "d5"
   ],
   "html": "<p>Lo Stonewall riunisce i pedoni neri in c6, d5, e6 ed f5. Controlla saldamente la casa e4, dove può installarsi un Cavallo, ma lascia libera e5 ai pezzi bianchi e chiude inizialmente l&#39;Alfiere in c8. Prima di pensare all&#39;attacco al Re, il Nero deve risolvere la coordinazione dei suoi pezzi.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r3q1rk/pp6/2p1bn1p/2QpNpp1/3P4/4PPP1/PP4BP/R4RK1 b - - 0 20",
   "orient": "b",
   "arrows": [
    [
     "f6",
     "d7"
    ]
   ],
   "hl": [
    "d7"
   ],
   "html": "<p>Il Bianco di solito occupa e5, scambia i pezzi più pericolosi del Nero o apre l&#39;ala di Donna. Il Nero cerca attività con i pezzi e, se il centro è chiuso, con i pedoni davanti al Re: ...f4 o ...g5 aprono linee. Quando il Bianco scambia in d5 e il Nero riprende col pedone e, il pedone e6 sparisce, l&#39;Alfiere c8 guadagna una diagonale e la struttura smette di essere un muro intatto.</p><div class=\"callout\">Pedoni neri in c6, d5, e6, f5: controllano e4 ma lasciano e5 al Bianco e chiudono l&#39;Alfiere in c8.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "rnbq1rk1/pp2b1pp/2p1pn2/3p1pB1/2PP4/2N2NP1/PP2PPBP/R2Q1RK1 b - - 1 8",
   "answer": "d7",
   "casaVuota": true,
   "skill": "La struttura Stonewall",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>la struttura Stonewall</b>.</p>",
   "ok": "Esatto: Cbd7.",
   "hint": "Pedoni neri in c6, d5, e6, f5: controllano e4 ma lasciano e5 al Bianco e chiudono l&#39;Alfiere in c8."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1b1qr1k/pp1n2p1/2p1pb1p/3p1p2/2PP4/4PNP1/PPQ1NPBP/R4RK1 w - - 0 13",
   "orient": "w",
   "line": [
    "c4d5"
   ],
   "alternative": [
    "e2f4",
    "e2c1"
   ],
   "skill": "La struttura Stonewall",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: la struttura Stonewall."
   ],
   "hintSq": "c4",
   "ok": "Esatto: cxd5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r3q1rk/pp6/2p1bn1p/2QpNpp1/3P4/4PPP1/PP4BP/R4RK1 b - - 0 20",
   "orient": "b",
   "line": [
    "f6d7"
   ],
   "alternative": [
    "h6h5",
    "g8g7"
   ],
   "skill": "La struttura Stonewall",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f6",
   "ok": "Esatto: Cd7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r6k/p2b2r1/1ppq4/3p1p2/1P1P1P1p/2Q1P3/P1R3BP/4R2K b - - 0 29",
   "orient": "b",
   "arrows": [
    [
     "a8",
     "g8"
    ]
   ],
   "hl": [
    "g8"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r3q1rk/pp2b3/2p1bn1p/3pNpp1/3P4/2QNPPP1/PP4BP/R4RK1 w - - 1 19",
   "meta": "Botvinnik – Smyslov, 1958. Una partita che mostra bene il tema «La struttura Stonewall»: pedoni neri in c6, d5, e6, f5: controllano e4 ma lasciano e5 al Bianco e chiudono l'Alfiere in c8.",
   "moves": [
    "Nc5",
    "Bxc5",
    "Qxc5",
    "Nd7",
    "Nxd7",
    "Qxd7",
    "Rae1",
    "Rg7"
   ],
   "note": {
    "4": "Una scelta tipica del tema «la struttura Stonewall»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r6k/p2b2r1/1ppq4/3p1p2/1P1P1P1p/2Q1P3/P1R3BP/4R2K b - - 0 29",
   "orient": "b",
   "line": [
    "a8g8"
   ],
   "alternative": [
    "d6e7",
    "a7a5"
   ],
   "skill": "La struttura Stonewall",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "a8",
   "ok": "Esatto: Tag8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "La struttura Stonewall",
     "q": "Quale frase descrive «La struttura Stonewall»?",
     "opts": [
      "Un Alfiere vale quanto i pedoni sul suo colore gli permettono. Come migliorarlo o scambiarlo.",
      "Quando i due Alfieri valgono più di Alfiere e Cavallo, e come sfruttarli nelle posizioni aperte.",
      "Pedoni neri in c6, d5, e6, f5: controllano e4 ma lasciano e5 al Bianco e chiudono l'Alfiere in c8."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «La struttura Stonewall»: pedoni neri in c6, d5, e6, f5: controllano e4 ma lasciano e5 al Bianco e chiudono l'Alfiere in c8."
    },
    {
     "type": "play",
     "fen": "4b1rk/p5r1/1pp4q/3p1p2/1P1P1P1p/4PB2/P1R1Q2P/4R2K b - - 6 32",
     "orient": "b",
     "line": [
      "h4h3"
     ],
     "alternative": [
      "h6d6",
      "h6e6"
     ],
     "skill": "La struttura Stonewall",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: h3 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "7k/p7/1pp5/1P1p1p1b/3P1P1q/4PQ1p/P5rP/2R1R2K w - - 1 37",
     "answer": "g2",
     "casaVuota": false,
     "skill": "La struttura Stonewall",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Dxg2.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "La struttura Stonewall",
     "q": "A quale argomento corrisponde: «Pedoni neri in c6, d5, e6, f5: controllano e4 ma lasciano e5 al Bianco e chiudono l'Alfiere in c8.»?",
     "opts": [
      "Il pedone passato protetto",
      "Il cuneo di pedone",
      "La struttura Stonewall"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «La struttura Stonewall»."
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
