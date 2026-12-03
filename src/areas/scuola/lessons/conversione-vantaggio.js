/* Unità «Convertire un vantaggio» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "conversione-vantaggio",
 "livello": 5,
 "titolo": "Convertire un vantaggio",
 "temi": [
  "advantage",
  "crushing"
 ],
 "copertina": {
  "fen": "r1b2rk1/pp1nbpp1/4pn1p/q1pp2B1/2PP4/2NBPN2/PPQ2PPP/3RK2R w K - 0 10",
  "orient": "w",
  "arrows": [
   [
    "g5",
    "h4"
   ]
  ],
  "hl": [
   "h4"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Convertire un vantaggio",
   "type": "theory",
   "fen": "r1b2rk1/pp2bpp1/1n2pn1p/q7/2BP3B/2N2N2/PPQ2PPP/3RK2R w K - 1 13",
   "orient": "w",
   "arrows": [
    [
     "c4",
     "b3"
    ]
   ],
   "hl": [
    "b3"
   ],
   "html": "<p>Una casa migliore, un pedone debole nel campo avversario, un pezzo più attivo: nessuno di questi vantaggi basta da solo a vincere. La tecnica consiste nel concatenarli. La pressione su un pedone debole costringe a difenderlo, la difesa cede una colonna o una casa, e da lì entrano la Torre o il Re; alla fine compare un pedone in più o un passato.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "2r2rk1/pp2npp1/4p2p/qb2N3/3P4/2N5/PPQ2PPP/3RR1K1 w - - 0 19",
   "orient": "w",
   "arrows": [
    [
     "c2",
     "b3"
    ]
   ],
   "hl": [
    "b3"
   ],
   "html": "<p>Prima di ogni scambio ci si chiede quali vantaggi si mantengono e quali si perdono. Scambiare i pezzi favorisce chi gioca contro un pedone debole, perché restano meno difensori, ma non si scambia il pezzo che sfrutta meglio la debolezza. E mentre si accumulano vantaggi si controlla il controgioco avversario.</p><div class=\"callout\">Come trasformare un vantaggio in vittoria: semplificare nel modo giusto, evitare controgiochi, non avere fretta.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1b2rk1/pp1nbpp1/4pn1p/q1pp2B1/2PP4/2NBPN2/PPQ2PPP/3RK2R w K - 0 10",
   "answer": "h4",
   "casaVuota": true,
   "skill": "Convertire un vantaggio",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>convertire un vantaggio</b>.</p>",
   "ok": "Esatto: Ah4.",
   "hint": "Come trasformare un vantaggio in vittoria: semplificare nel modo giusto, evitare controgiochi, non avere fretta."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1b2rk1/pp2bpp1/1n2pn1p/q7/2BP3B/2N2N2/PPQ2PPP/3RK2R w K - 1 13",
   "orient": "w",
   "line": [
    "c4b3"
   ],
   "alternative": [
    "c4d3",
    "f3e5"
   ],
   "skill": "Convertire un vantaggio",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: convertire un vantaggio."
   ],
   "hintSq": "c4",
   "ok": "Esatto: Ab3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "2r2rk1/pp2npp1/4p2p/qb2N3/3P4/2N5/PPQ2PPP/3RR1K1 w - - 0 19",
   "orient": "w",
   "line": [
    "c2b3"
   ],
   "alternative": [
    "c2e4",
    "h2h4"
   ],
   "skill": "Convertire un vantaggio",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "c2",
   "ok": "Esatto: Db3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "2r2rk1/p3npp1/1qp1p2p/4R3/3P4/1QN5/PP3PPP/3R2K1 w - - 2 22",
   "orient": "w",
   "arrows": [
    [
     "b3",
     "c2"
    ]
   ],
   "hl": [
    "c2"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "2r2rk1/pp2bpp1/4pn1p/qb1BN3/3P3B/2N5/PPQ2PPP/3RR1K1 b - - 0 17",
   "meta": "Lasker – Capablanca, 1921. Una partita che mostra bene il tema «Accumulare e convertire i piccoli vantaggi»: una casa migliore, un pedone debole, un pezzo più attivo: nessuno vince da solo, la tecnica sta nel concatenarli.",
   "moves": [
    "Nxd5",
    "Bxe7",
    "Nxe7",
    "Qb3",
    "Bc6",
    "Nxc6",
    "bxc6",
    "Re5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «convertire un vantaggio»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "2r2rk1/p3npp1/1qp1p2p/4R3/3P4/1QN5/PP3PPP/3R2K1 w - - 2 22",
   "orient": "w",
   "line": [
    "b3c2"
   ],
   "alternative": [
    "b3b6",
    "b3a3"
   ],
   "skill": "Convertire un vantaggio",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "b3",
   "ok": "Esatto: Dc2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Convertire un vantaggio",
     "q": "Quale frase descrive «Convertire un vantaggio»?",
     "opts": [
      "Come trasformare un vantaggio in vittoria: semplificare nel modo giusto, evitare controgiochi, non avere fretta.",
      "Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo.",
      "Un pedone spinto in territorio nemico che non si riesce a eliminare: vale per le case che controlla."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Convertire un vantaggio»: come trasformare un vantaggio in vittoria: semplificare nel modo giusto, evitare controgiochi, non avere fretta."
    },
    {
     "type": "play",
     "fen": "6k1/p4pp1/1qr1p3/3p1n2/3P3p/1P1Q3P/P3NPP1/3R1K2 b - - 3 29",
     "orient": "b",
     "line": [
      "g7g6"
     ],
     "alternative": [
      "b6c7",
      "a7a5"
     ],
     "skill": "Convertire un vantaggio",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: g6 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "6k1/5p2/r3p1p1/3p1n2/3P3p/1P1R3P/4NPP1/6K1 w - - 3 37",
     "answer": "g4",
     "casaVuota": true,
     "skill": "Convertire un vantaggio",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: g4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Convertire un vantaggio",
     "q": "A quale argomento corrisponde: «Come trasformare un vantaggio in vittoria: semplificare nel modo giusto, evitare controgiochi, non avere fretta.»?",
     "opts": [
      "Convertire un vantaggio",
      "Le catene di pedoni",
      "Le isole di pedoni"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Convertire un vantaggio»."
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
