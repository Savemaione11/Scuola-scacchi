/* Unità «Il controllo della settima traversa» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "settima-traversa",
 "livello": 5,
 "titolo": "Il controllo della settima traversa",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rn2kbnr/pp3ppp/1q2p3/2PpP3/8/2NQ4/PPP1NPPP/R1B1K2R b KQkq - 0 8",
  "orient": "b",
  "arrows": [
   [
    "f8",
    "c5"
   ]
  ],
  "hl": [
   "c5"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Il controllo della settima traversa",
   "type": "theory",
   "fen": "rn2k2r/pp2nppp/2q1p3/2NpP3/8/3Q4/PPP1NPPP/R1B2RK1 b kq - 0 11",
   "orient": "b",
   "arrows": [
    [
     "c6",
     "c5"
    ]
   ],
   "hl": [
    "c5"
   ],
   "html": "<p>Una Torre in settima attacca lateralmente i pedoni ancora sulla casa di partenza e relega il Re in ottava, con la minaccia di unirsi a un altro pezzo per dare scacchi. Per il Nero l&#39;equivalente è la seconda traversa del Bianco. Il motivo della forza è semplice: i pedoni non si difendono di lato, quindi ciascuno deve essere protetto da un pezzo.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "2r3k1/ppr2p2/1qn1p1p1/3pP1Pp/3N1P2/P1PRQ3/1P2R1KP/8 b - - 10 26",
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
   "html": "<p>Serve una strada d&#39;ingresso: di solito si apre una colonna con uno scambio di pedoni, la si occupa con una Torre e la si raddoppia, così l&#39;entrata non può essere impedita. Con due Torri in settima la minaccia cresce: si proteggono, cambiano colonna senza perdere contatto e danno una serie di scacchi al Re bloccato.</p><div class=\"callout\">Una Torre in settima attacca di fianco i pedoni rimasti in casa e imprigiona il Re in ottava.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "rn2kbnr/pp3ppp/1q2p3/2PpP3/8/2NQ4/PPP1NPPP/R1B1K2R b KQkq - 0 8",
   "answer": "c5",
   "casaVuota": false,
   "skill": "Il controllo della settima traversa",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il controllo della settima traversa</b>.</p>",
   "ok": "Esatto: Axc5.",
   "hint": "Una Torre in settima attacca di fianco i pedoni rimasti in casa e imprigiona il Re in ottava."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "rn2k2r/pp2nppp/2q1p3/2NpP3/8/3Q4/PPP1NPPP/R1B2RK1 b kq - 0 11",
   "orient": "b",
   "line": [
    "c6c5"
   ],
   "skill": "Il controllo della settima traversa",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il controllo della settima traversa."
   ],
   "hintSq": "c6",
   "ok": "Esatto: Dxc5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "2r3k1/ppr2p2/1qn1p1p1/3pP1Pp/3N1P2/P1PRQ3/1P2R1KP/8 b - - 10 26",
   "orient": "b",
   "line": [
    "c6e7"
   ],
   "alternative": [
    "b6a6",
    "c6d4"
   ],
   "skill": "Il controllo della settima traversa",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "c6",
   "ok": "Esatto: Ce7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "2r5/1p3pk1/1q2p3/p2pPpPp/2r2P2/P1PR1Q2/1P2R1KP/8 b - - 1 32",
   "orient": "b",
   "arrows": [
    [
     "g7",
     "g6"
    ]
   ],
   "hl": [
    "g6"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "4r1k1/ppr2p2/1qn1p1p1/3pP1Pp/3N1P2/P1PRQ3/1P2R1KP/8 w - - 7 25",
   "meta": "Nimzowitsch – Capablanca, 1927. Una partita che mostra bene il tema «Il controllo della settima traversa»: una Torre in settima attacca di fianco i pedoni rimasti in casa e imprigiona il Re in ottava.",
   "moves": [
    "Red2",
    "Rec8",
    "Re2",
    "Ne7",
    "Red2",
    "Rc4",
    "Qh3",
    "Kg7"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il controllo della settima traversa»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "2r5/1p3pk1/1q2p3/p2pPpPp/2r2P2/P1PR1Q2/1P2R1KP/8 b - - 1 32",
   "orient": "b",
   "line": [
    "g7g6"
   ],
   "alternative": [
    "c4e4"
   ],
   "skill": "Il controllo della settima traversa",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "g7",
   "ok": "Esatto: Rg6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il controllo della settima traversa",
     "q": "Quale frase descrive «Il controllo della settima traversa»?",
     "opts": [
      "Una diagonale di pedoni che si difendono: si attacca dalla parte verso cui punta e si colpisce la base.",
      "Meno isole significano struttura migliore, ma spesso le isole sono il prezzo di un vantaggio altrove.",
      "Una Torre in settima attacca di fianco i pedoni rimasti in casa e imprigiona il Re in ottava."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Il controllo della settima traversa»: una Torre in settima attacca di fianco i pedoni rimasti in casa e imprigiona il Re in ottava."
    },
    {
     "type": "play",
     "fen": "8/1p3p2/4p1k1/pq1pPpPp/3rrP2/P1P3K1/1P1R1Q1P/8 w - - 0 37",
     "orient": "w",
     "line": [
      "c3d4"
     ],
     "skill": "Il controllo della settima traversa",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: cxd4 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "8/5p2/4p1k1/3pPpPp/1p1PrP2/6K1/1P1R1Q1P/7q w - - 4 43",
     "answer": "d3",
     "casaVuota": true,
     "skill": "Il controllo della settima traversa",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Td3.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il controllo della settima traversa",
     "q": "A quale argomento corrisponde: «Una Torre in settima attacca di fianco i pedoni rimasti in casa e imprigiona il Re in ottava.»?",
     "opts": [
      "Le maggioranze di pedoni",
      "I complessi di colore",
      "Il controllo della settima traversa"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il controllo della settima traversa»."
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
