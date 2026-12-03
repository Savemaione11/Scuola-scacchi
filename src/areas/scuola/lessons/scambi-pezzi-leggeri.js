/* Unità «Scambiare i pezzi leggeri» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "scambi-pezzi-leggeri",
 "livello": 5,
 "titolo": "Scambiare i pezzi leggeri",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqkb1r/ppp1pppp/1nn5/4P3/2PP4/8/PP4PP/RNBQKBNR w KQkq - 1 7",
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
   "title": "Scambiare i pezzi leggeri",
   "type": "theory",
   "fen": "r2qk2r/ppp2ppp/1nn1p3/4P3/1bPP2b1/2N1BN2/PP2B1PP/R2QK2R b KQkq - 5 11",
   "orient": "b",
   "arrows": [
    [
     "g4",
     "f3"
    ]
   ],
   "hl": [
    "f3"
   ],
   "html": "<p>Ogni scambio di pezzi leggeri si valuta guardando ciò che resta, non ciò che esce. La domanda non è se il pezzo che cedo è buono, ma se la posizione che ne risulta è migliore per me. Per questo a volte è giusto scambiare un pezzo magnifico: se con lui sparisce il miglior pezzo dell&#39;avversario o l&#39;ultimo difensore di una casa chiave, lo scambio conviene.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "2kr3r/ppp2ppp/1nn1p3/4P3/1bPP3R/2N2P2/PP3Bq1/R2QKB2 b Q - 3 17",
   "orient": "b",
   "arrows": [
    [
     "g2",
     "g5"
    ]
   ],
   "hl": [
    "g5"
   ],
   "html": "<p>Tre criteri guidano la scelta. Si scambia il pezzo più attivo dell&#39;avversario o quello che difende qualcosa di importante. Si tiene il pezzo che avrà più futuro nella struttura che nasce. E si conta il Re: dopo gli scambi diventa un pezzo in più, e chi lo ha più attivo vince di solito il finale.</p><div class=\"callout\">Uno scambio si giudica da ciò che resta in scacchiera, non da ciò che si dà: spesso conviene cedere il proprio pezzo migliore.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqkb1r/ppp1pppp/1nn5/4P3/2PP4/8/PP4PP/RNBQKBNR w KQkq - 1 7",
   "answer": "e3",
   "casaVuota": true,
   "skill": "Scambiare i pezzi leggeri",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>scambiare i pezzi leggeri</b>.</p>",
   "ok": "Esatto: Ae3.",
   "hint": "Uno scambio si giudica da ciò che resta in scacchiera, non da ciò che si dà: spesso conviene cedere il proprio pezzo migliore."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r2qk2r/ppp2ppp/1nn1p3/4P3/1bPP2b1/2N1BN2/PP2B1PP/R2QK2R b KQkq - 5 11",
   "orient": "b",
   "line": [
    "g4f3"
   ],
   "skill": "Scambiare i pezzi leggeri",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: scambiare i pezzi leggeri."
   ],
   "hintSq": "g4",
   "ok": "Esatto: Axf3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "2kr3r/ppp2ppp/1nn1p3/4P3/1bPP3R/2N2P2/PP3Bq1/R2QKB2 b Q - 3 17",
   "orient": "b",
   "line": [
    "g2g5"
   ],
   "alternative": [
    "g2g6"
   ],
   "skill": "Scambiare i pezzi leggeri",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "g2",
   "ok": "Esatto: Dg5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "2kr3r/ppp3p1/1nn1p3/5qbp/2PPQ3/P1N2P1R/1P2BB2/3RK3 w - - 2 25",
   "orient": "w",
   "arrows": [
    [
     "e4",
     "f5"
    ]
   ],
   "hl": [
    "f5"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "2kr3r/ppp2ppp/1nn1p3/4P3/1bPP2R1/2N2P2/PP2BB1q/R2QK3 w Q - 0 16",
   "meta": "Lasker – Tarrasch, 1923. Una partita che mostra bene il tema «Scambiare i pezzi leggeri»: uno scambio si giudica da ciò che resta in scacchiera, non da ciò che si dà: spesso conviene cedere il proprio pezzo migliore.",
   "moves": [
    "Rh4",
    "Qg2",
    "Bf1",
    "Qg5",
    "Qc2",
    "h5",
    "Rd1",
    "Qh6"
   ],
   "note": {
    "4": "Una scelta tipica del tema «scambiare i pezzi leggeri»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "2kr3r/ppp3p1/1nn1p3/5qbp/2PPQ3/P1N2P1R/1P2BB2/3RK3 w - - 2 25",
   "orient": "w",
   "line": [
    "e4f5"
   ],
   "skill": "Scambiare i pezzi leggeri",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "e4",
   "ok": "Esatto: Dxf5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Scambiare i pezzi leggeri",
     "q": "Quale frase descrive «Scambiare i pezzi leggeri»?",
     "opts": [
      "Quando i due Alfieri valgono più di Alfiere e Cavallo, e come sfruttarli nelle posizioni aperte.",
      "Uno scambio si giudica da ciò che resta in scacchiera, non da ciò che si dà: spesso conviene cedere il proprio pezzo migliore.",
      "Un Alfiere vale quanto i pedoni sul suo colore gli permettono. Come migliorarlo o scambiarlo."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Scambiare i pezzi leggeri»: uno scambio si giudica da ciò che resta in scacchiera, non da ciò che si dà: spesso conviene cedere il proprio pezzo migliore."
    },
    {
     "type": "play",
     "fen": "1knr3r/p3n3/2p2bp1/3P1p2/2P2P1p/P2B3R/4NB2/3R1K2 w - - 0 34",
     "orient": "w",
     "line": [
      "d1b1"
     ],
     "skill": "Scambiare i pezzi leggeri",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Tb1+ è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "k4r2/pn5r/B1pP2p1/2P2p2/5P1p/P3R3/8/4RK2 b - - 3 44",
     "answer": "h8",
     "casaVuota": true,
     "skill": "Scambiare i pezzi leggeri",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Thh8.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Scambiare i pezzi leggeri",
     "q": "A quale argomento corrisponde: «Uno scambio si giudica da ciò che resta in scacchiera, non da ciò che si dà: spesso conviene cedere il proprio pezzo migliore.»?",
     "opts": [
      "Il cuneo di pedone",
      "Scambiare i pezzi leggeri",
      "Il pedone passato protetto"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Scambiare i pezzi leggeri»."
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
