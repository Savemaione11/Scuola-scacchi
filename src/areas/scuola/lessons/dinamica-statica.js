/* Unità «Gioco dinamico e gioco statico» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "dinamica-statica",
 "livello": 5,
 "titolo": "Gioco dinamico e gioco statico",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqk2r/pp3ppp/2n1pn2/2bp4/2P5/2N1PN2/PP3PPP/R1BQKB1R w KQkq - 0 7",
  "orient": "w",
  "arrows": [
   [
    "a2",
    "a3"
   ]
  ],
  "hl": [
   "a3"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Gioco dinamico e gioco statico",
   "type": "theory",
   "fen": "r1bqk2r/1p3ppp/p1n1pn2/2bp4/1PP5/P1N1PN2/5PPP/R1BQKB1R b KQkq b3 0 8",
   "orient": "b",
   "arrows": [
    [
     "c5",
     "d6"
    ]
   ],
   "hl": [
    "d6"
   ],
   "html": "<p>Un vantaggio statico mantiene il valore per molte mosse: materiale in più, un pedone debole nel campo avversario, una casa forte, la coppia degli Alfieri. Un vantaggio dinamico dipende da attività e tempo: sviluppo migliore, pezzi coordinati contro il Re, iniziativa. Il primo si gestisce con calma; il secondo va usato presto, perché sparisce se l&#39;avversario si riorganizza.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1b2rk1/4qppp/p1nbpn2/1p6/1PB5/P1N1PN2/1B1Q1PPP/R3K2R w KQ b6 0 13",
   "orient": "w",
   "arrows": [
    [
     "c4",
     "d3"
    ]
   ],
   "hl": [
    "d3"
   ],
   "html": "<p>La distinzione è una guida. Un&#39;iniziativa può trasformarsi in un vantaggio duraturo, e un pedone in più può andare perso se il Re è esposto. Per valutare una posizione si pesano entrambe le cose e si calcola se il lato attivo può agire prima che l&#39;altro si consolidi.</p><div class=\"callout\">Due modi di giocare: sfruttare un vantaggio durevole oppure creare squilibri e giocare con iniziativa.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/pp3ppp/2n1pn2/2bp4/2P5/2N1PN2/PP3PPP/R1BQKB1R w KQkq - 0 7",
   "answer": "a3",
   "casaVuota": true,
   "skill": "Gioco dinamico e gioco statico",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>gioco dinamico e gioco statico</b>.</p>",
   "ok": "Esatto: a3.",
   "hint": "Due modi di giocare: sfruttare un vantaggio durevole oppure creare squilibri e giocare con iniziativa."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bqk2r/1p3ppp/p1n1pn2/2bp4/1PP5/P1N1PN2/5PPP/R1BQKB1R b KQkq b3 0 8",
   "orient": "b",
   "line": [
    "c5d6"
   ],
   "alternative": [
    "c5a7",
    "c5e7"
   ],
   "skill": "Gioco dinamico e gioco statico",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: gioco dinamico e gioco statico."
   ],
   "hintSq": "c5",
   "ok": "Esatto: Ad6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1b2rk1/4qppp/p1nbpn2/1p6/1PB5/P1N1PN2/1B1Q1PPP/R3K2R w KQ b6 0 13",
   "orient": "w",
   "line": [
    "c4d3"
   ],
   "alternative": [
    "c4b3",
    "c4a2"
   ],
   "skill": "Gioco dinamico e gioco statico",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "c4",
   "ok": "Esatto: Ad3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r2r2k1/1b2qppp/p2bpn2/1p2n3/1P6/P1NBPN2/1B2QPPP/R4RK1 w - - 6 16",
   "orient": "w",
   "arrows": [
    [
     "f3",
     "e5"
    ]
   ],
   "hl": [
    "e5"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1b2rk1/1p2qppp/p1nbpn2/3p4/1PP5/P1NBPN2/1B1Q1PPP/R3K2R b KQ - 6 11",
   "meta": "Rotlewi – Rubinstein, 1907. Una partita che mostra bene il tema «Vantaggi statici e dinamici»: il vantaggio statico dura molte mosse; quello dinamico dipende da attività e tempo e va usato presto.",
   "moves": [
    "dxc4",
    "Bxc4",
    "b5",
    "Bd3",
    "Rd8",
    "Qe2",
    "Bb7",
    "O-O"
   ],
   "note": {
    "4": "Una scelta tipica del tema «gioco dinamico e gioco statico»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r2r2k1/1b2qppp/p2bpn2/1p2n3/1P6/P1NBPN2/1B2QPPP/R4RK1 w - - 6 16",
   "orient": "w",
   "line": [
    "f3e5"
   ],
   "skill": "Gioco dinamico e gioco statico",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "f3",
   "ok": "Esatto: Cxe5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Gioco dinamico e gioco statico",
     "q": "Quale frase descrive «Gioco dinamico e gioco statico»?",
     "opts": [
      "Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo.",
      "Un pedone spinto in territorio nemico che non si riesce a eliminare: vale per le case che controlla.",
      "Due modi di giocare: sfruttare un vantaggio durevole oppure creare squilibri e giocare con iniziativa."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Gioco dinamico e gioco statico»: due modi di giocare: sfruttare un vantaggio durevole oppure creare squilibri e giocare con iniziativa."
    },
    {
     "type": "play",
     "fen": "2rr2k1/1b2qppp/pb2pn2/1p2P3/1P3P2/P1NB4/1B2Q1PP/R4R1K b - - 2 20",
     "orient": "b",
     "line": [
      "f6g4"
     ],
     "skill": "Gioco dinamico e gioco statico",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Cg4 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "3r2k1/1b3ppp/pb2p3/1p2P3/1P2BPnP/P1r5/1B2Q2P/R4R1K b - - 0 23",
     "answer": "d2",
     "casaVuota": true,
     "skill": "Gioco dinamico e gioco statico",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Td2.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Gioco dinamico e gioco statico",
     "q": "A quale argomento corrisponde: «Due modi di giocare: sfruttare un vantaggio durevole oppure creare squilibri e giocare con iniziativa.»?",
     "opts": [
      "Le catene di pedoni",
      "Le isole di pedoni",
      "Gioco dinamico e gioco statico"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Gioco dinamico e gioco statico»."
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
