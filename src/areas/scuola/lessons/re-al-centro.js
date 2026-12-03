/* Unità «Attaccare il Re al centro» (livello 6) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "re-al-centro",
 "livello": 6,
 "titolo": "Attaccare il Re al centro",
 "temi": [
  "middlegame",
  "exposedKing"
 ],
 "copertina": {
  "fen": "r1b1kb1r/pp2pppp/2n2n2/q2p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq - 4 7",
  "orient": "w",
  "arrows": [
   [
    "e2",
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
   "title": "Attaccare il Re al centro",
   "type": "theory",
   "fen": "r1b1k2r/pp3ppp/2n1p3/q2p4/1b1PnB2/1QNBPN2/PP3PPP/R3K2R w KQkq - 2 10",
   "orient": "w",
   "arrows": [
    [
     "a1",
     "c1"
    ]
   ],
   "hl": [
    "c1"
   ],
   "html": "<p>Un Re che resta al centro ha davanti le colonne d ed e, le prime ad aprirsi. Finché non arrocca la sua Torre in h8 non gioca, e ogni pezzo tra lui e un pezzo nemico è inchiodato. Quando l&#39;avversario ha il Re al centro, il piano è aprire il centro il prima possibile, anche a costo di un pedone, e giocare con guadagno di tempo, così che non trovi il momento di arroccare.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1b1k2r/p4ppp/1pn1p3/q2p4/3P1B2/bQPBPN2/P4PPP/1R2K2R w Kkq - 0 13",
   "orient": "w",
   "arrows": [
    [
     "e3",
     "e4"
    ]
   ],
   "hl": [
    "e4"
   ],
   "html": "<p>Contano i tempi e i pezzi sviluppati, non il materiale. Se entrambi i Re sono ancora al centro, apre il gioco chi ha più pezzi fuori, e appena l&#39;attacco è deciso conviene mettere al sicuro il proprio Re.</p><div class=\"callout\">Un Re che non ha arroccato ha davanti le colonne d ed e: si apre il centro subito, anche a costo di un pedone, guadagnando tempi.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1b1kb1r/pp2pppp/2n2n2/q2p4/3P1B2/2N2N2/PP2PPPP/R2QKB1R w KQkq - 4 7",
   "answer": "e3",
   "casaVuota": true,
   "skill": "Attaccare il Re al centro",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>attaccare il Re al centro</b>.</p>",
   "ok": "Esatto: e3.",
   "hint": "Un Re che non ha arroccato ha davanti le colonne d ed e: si apre il centro subito, anche a costo di un pedone, guadagnando tempi."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1b1k2r/pp3ppp/2n1p3/q2p4/1b1PnB2/1QNBPN2/PP3PPP/R3K2R w KQkq - 2 10",
   "orient": "w",
   "line": [
    "a1c1"
   ],
   "alternative": [
    "e1g1",
    "d3e4"
   ],
   "skill": "Attaccare il Re al centro",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: attaccare il Re al centro."
   ],
   "hintSq": "a1",
   "ok": "Esatto: Tc1 è la scelta della partita. Il motore preferisce di poco O-O (vale anche quella)."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1b1k2r/p4ppp/1pn1p3/q2p4/3P1B2/bQPBPN2/P4PPP/1R2K2R w Kkq - 0 13",
   "orient": "w",
   "line": [
    "e3e4"
   ],
   "alternative": [
    "d3b5"
   ],
   "skill": "Attaccare il Re al centro",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "e3",
   "ok": "Esatto: e4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r3k2r/3b1ppp/ppn1p3/qB6/3PpB2/bQP5/P2N1PPP/1R2K2R w Kkq - 0 16",
   "orient": "w",
   "arrows": [
    [
     "b5",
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
   "start": "r1b1k2r/pp3ppp/2n1p3/q2p4/1b1P1B2/1QPBPN2/P4PPP/2R1K2R b Kkq - 0 11",
   "meta": "Botvinnik – Denker, 1945. Una partita che mostra bene il tema «Attaccare il Re al centro»: un Re che non ha arroccato ha davanti le colonne d ed e: si apre il centro subito, anche a costo di un pedone, guadagnando tempi.",
   "moves": [
    "Ba3",
    "Rb1",
    "b6",
    "e4",
    "dxe4",
    "Bb5",
    "Bd7",
    "Nd2"
   ],
   "note": {
    "4": "Una scelta tipica del tema «attaccare il Re al centro»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r3k2r/3b1ppp/ppn1p3/qB6/3PpB2/bQP5/P2N1PPP/1R2K2R w Kkq - 0 16",
   "orient": "w",
   "line": [
    "b5c6"
   ],
   "skill": "Attaccare il Re al centro",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "b5",
   "ok": "Esatto: Axc6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Attaccare il Re al centro",
     "q": "Quale frase descrive «Attaccare il Re al centro»?",
     "opts": [
      "Un Re che non ha arroccato ha davanti le colonne d ed e: si apre il centro subito, anche a costo di un pedone, guadagnando tempi.",
      "Come occuparle con le Torri, raddoppiarle e penetrare alla settima traversa.",
      "Forza e debolezza del pedone di donna isolato: quando giocare per l'attacco e quando puntare al finale."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Attaccare il Re al centro»: un Re che non ha arroccato ha davanti le colonne d ed e: si apre il centro subito, anche a costo di un pedone, guadagnando tempi."
    },
    {
     "type": "play",
     "fen": "r3k2r/5ppp/ppbBp3/5q2/2NP4/bQP1p3/P4PPP/1R2K2R w Kkq - 0 19",
     "orient": "w",
     "line": [
      "c4e3"
     ],
     "skill": "Attaccare il Re al centro",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Cxe3 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "7r/3k1ppp/p1bbp3/7r/3P4/2P1N3/P1Q2PPP/5RK1 w - - 7 25",
     "answer": "h3",
     "casaVuota": true,
     "skill": "Attaccare il Re al centro",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: h3.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Attaccare il Re al centro",
     "q": "A quale argomento corrisponde: «Un Re che non ha arroccato ha davanti le colonne d ed e: si apre il centro subito, anche a costo di un pedone, guadagnando tempi.»?",
     "opts": [
      "Attaccare il Re al centro",
      "Valutare una posizione",
      "Il blocco del pedone passato"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Attaccare il Re al centro»."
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
