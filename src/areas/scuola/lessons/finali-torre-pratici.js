/* Unità «Finali di Torre pratici» (livello 4) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "finali-torre-pratici",
 "livello": 4,
 "titolo": "Finali di Torre pratici",
 "temi": [
  "rookEndgame"
 ],
 "copertina": {
  "fen": "r7/p3k2p/1pR3p1/1P1p1p2/3P1P2/4P1P1/4KP2/8 b - - 0 35",
  "orient": "b",
  "arrows": [
   [
    "e7",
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
   "title": "Finali di Torre pratici",
   "type": "theory",
   "fen": "8/p2k1r1p/1p4p1/1P1p1p2/3P1PP1/3KPP2/8/4R3 w - - 9 43",
   "orient": "w",
   "arrows": [
    [
     "e1",
     "a1"
    ]
   ],
   "hl": [
    "a1"
   ],
   "html": "<p>Nei finali di Torre l&#39;attività vale spesso quanto un pedone. Una Torre attiva attacca pedoni, taglia il Re avversario e guadagna tempi con gli scacchi; una passiva si limita a difendere e lascia l&#39;iniziativa all&#39;altro. Ma l&#39;attività deve produrre qualcosa di concreto: un bersaglio, una traversa o una colonna da cui entrare, un passato da sostenere.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "8/p2kr3/1p4p1/1P1p1p1p/3P1PP1/2R1PPK1/8/8 w - - 0 52",
   "orient": "w",
   "arrows": [
    [
     "g3",
     "h4"
    ]
   ],
   "hl": [
    "h4"
   ],
   "html": "<p>Restano valide le regole classiche: la Torre sta dietro i passati, i propri e quelli dell&#39;avversario; la settima traversa vale quando ci sono pedoni da attaccare o un Re da tagliare; e la migliore difesa contro una Torre attiva è di solito un&#39;altra Torre attiva, non una passiva.</p><div class=\"callout\">Attività della Torre, taglio del Re e pedone passato lontano: le regole di buon senso dei finali più frequenti.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "r7/p3k2p/1pR3p1/1P1p1p2/3P1P2/4P1P1/4KP2/8 b - - 0 35",
   "answer": "d7",
   "casaVuota": true,
   "skill": "Finali di Torre pratici",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>finali di Torre pratici</b>.</p>",
   "ok": "Esatto: Rd7.",
   "hint": "Attività della Torre, taglio del Re e pedone passato lontano: le regole di buon senso dei finali più frequenti."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "8/p2k1r1p/1p4p1/1P1p1p2/3P1PP1/3KPP2/8/4R3 w - - 9 43",
   "orient": "w",
   "line": [
    "e1a1"
   ],
   "alternative": [
    "e1h1",
    "g4f5"
   ],
   "skill": "Finali di Torre pratici",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: finali di Torre pratici."
   ],
   "hintSq": "e1",
   "ok": "Esatto: Ta1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "8/p2kr3/1p4p1/1P1p1p1p/3P1PP1/2R1PPK1/8/8 w - - 0 52",
   "orient": "w",
   "line": [
    "g3h4"
   ],
   "alternative": [
    "g4h5",
    "g4f5"
   ],
   "skill": "Finali di Torre pratici",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "g3",
   "ok": "Esatto: Rh4 è la scelta della partita. Il motore preferisce di poco gxh5 (vale anche quella)."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "8/p2k4/1p4p1/1r1p2K1/3P1P2/R3P3/8/8 w - - 0 58",
   "orient": "w",
   "arrows": [
    [
     "a3",
     "a7"
    ]
   ],
   "hl": [
    "a7"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "8/p2kr2p/1p4p1/1P1p1p2/3P1PPK/2R1PP2/8/8 b - - 24 50",
   "meta": "Rubinstein – Alekhine, 1911. Una partita che mostra bene il tema «L'attività della Torre nel finale»: nei finali di Torre l'attività vale spesso un pedone: la Torre sta dietro i passati e la settima è preziosa.",
   "moves": [
    "h6",
    "Kg3",
    "h5",
    "Kh4",
    "Rh7",
    "Kg5",
    "fxg4",
    "fxg4"
   ],
   "note": {
    "4": "Una scelta tipica del tema «finali di Torre pratici»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "8/p2k4/1p4p1/1r1p2K1/3P1P2/R3P3/8/8 w - - 0 58",
   "orient": "w",
   "line": [
    "a3a7"
   ],
   "skill": "Finali di Torre pratici",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "a3",
   "ok": "Esatto: Txa7+ è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Finali di Torre pratici",
     "q": "Quale frase descrive «Finali di Torre pratici»?",
     "opts": [
      "Scacco perpetuo, pedone passato e Re esposto: come si pareggia e come si converte un vantaggio.",
      "Attività della Torre, taglio del Re e pedone passato lontano: le regole di buon senso dei finali più frequenti.",
      "Composizioni in cui il Bianco vince o patta con soluzioni sorprendenti: allenamento alla fantasia tattica."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Finali di Torre pratici»: attività della Torre, taglio del Re e pedone passato lontano: le regole di buon senso dei finali più frequenti."
    },
    {
     "type": "play",
     "fen": "8/R6K/1p1k1P2/3p4/3P4/6r1/8/8 b - - 2 62",
     "orient": "b",
     "line": [
      "g3f3"
     ],
     "alternative": [
      "g3g4",
      "g3h3"
     ],
     "skill": "Finali di Torre pratici",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Tf3 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "4K3/R4P2/1p1k4/3p4/3P4/8/8/3r4 b - - 16 71",
     "answer": "e1",
     "casaVuota": true,
     "skill": "Finali di Torre pratici",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Te1+.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Finali di Torre pratici",
     "q": "A quale argomento corrisponde: «Attività della Torre, taglio del Re e pedone passato lontano: le regole di buon senso dei finali più frequenti.»?",
     "opts": [
      "Finali Cavallo contro Alfiere",
      "Finali di Torre pratici",
      "Finali di Torre teorici"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Finali di Torre pratici»."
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
