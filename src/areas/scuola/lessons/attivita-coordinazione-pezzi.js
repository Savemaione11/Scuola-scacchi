/* Unità «Attività e coordinazione dei pezzi» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "attivita-coordinazione-pezzi",
 "livello": 5,
 "titolo": "Attività e coordinazione dei pezzi",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqk2r/ppppbppp/2nn4/1B2p3/3P4/5N2/PPP1QPPP/RNB2RK1 w kq - 3 7",
  "orient": "w",
  "arrows": [
   [
    "b5",
    "c6"
   ]
  ],
  "hl": [
   "c6"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Attività e coordinazione dei pezzi",
   "type": "theory",
   "fen": "r1bqk2r/p1ppbppp/2pn4/4P3/8/5N2/PPP1QPPP/RNB2RK1 b kq - 0 8",
   "orient": "b",
   "arrows": [
    [
     "d6",
     "b7"
    ]
   ],
   "hl": [
    "b7"
   ],
   "html": "<p>Un pezzo attivo ha opzioni utili; più pezzi coordinati combinano quelle opzioni e creano minacce che nessuno produrrebbe da solo. La coordinazione si riconosce dai ruoli: un pezzo elimina un difensore, un altro occupa la linea aperta, un terzo controlla le case di fuga. Perciò non basta contare gli attaccanti o portarli vicino al Re: bisogna verificare che non si intralcino, che possano entrare con tempo e che l&#39;avversario non abbia uno scambio che smonta l&#39;attacco.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1bq1rk1/pn3ppp/2pp4/8/1P1R4/2N5/P1P1QPPP/R1B3K1 b - b3 0 14",
   "orient": "b",
   "arrows": [
    [
     "f8",
     "e8"
    ]
   ],
   "hl": [
    "e8"
   ],
   "html": "<p>Spesso la mossa decisiva non è muovere ancora il pezzo più attivo, ma portare quello che non partecipa ancora.</p><div class=\"callout\">Pezzi attivi che combinano le loro opzioni creano minacce che nessuno farebbe da solo: contano i ruoli.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqk2r/ppppbppp/2nn4/1B2p3/3P4/5N2/PPP1QPPP/RNB2RK1 w kq - 3 7",
   "answer": "c6",
   "casaVuota": false,
   "skill": "Attività e coordinazione dei pezzi",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>attività e coordinazione dei pezzi</b>.</p>",
   "ok": "Esatto: Axc6.",
   "hint": "Pezzi attivi che combinano le loro opzioni creano minacce che nessuno farebbe da solo: contano i ruoli."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bqk2r/p1ppbppp/2pn4/4P3/8/5N2/PPP1QPPP/RNB2RK1 b kq - 0 8",
   "orient": "b",
   "line": [
    "d6b7"
   ],
   "alternative": [
    "d6f5"
   ],
   "skill": "Attività e coordinazione dei pezzi",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: attività e coordinazione dei pezzi."
   ],
   "hintSq": "d6",
   "ok": "Esatto: Cb7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1bq1rk1/pn3ppp/2pp4/8/1P1R4/2N5/P1P1QPPP/R1B3K1 b - b3 0 14",
   "orient": "b",
   "line": [
    "f8e8"
   ],
   "alternative": [
    "d6d5",
    "c8e6"
   ],
   "skill": "Attività e coordinazione dei pezzi",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f8",
   "ok": "Esatto: Te8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r3r1k1/pn1q1ppp/2pp4/8/1P1R4/4BQN1/P1b2PPP/R5K1 w - - 0 19",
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
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1bq1rk1/pnp2ppp/2p5/3pP3/3R4/2N5/PPP1QPPP/R1B3K1 w - d6 0 13",
   "meta": "Keres – Unzicker, 1956. Una partita che mostra bene il tema «Attività e coordinazione dei pezzi»: pezzi attivi che combinano le loro opzioni creano minacce che nessuno farebbe da solo: contano i ruoli.",
   "moves": [
    "exd6",
    "cxd6",
    "b4",
    "Re8",
    "Be3",
    "Be6",
    "Qf3",
    "Qd7"
   ],
   "note": {
    "4": "Una scelta tipica del tema «attività e coordinazione dei pezzi»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r3r1k1/pn1q1ppp/2pp4/8/1P1R4/4BQN1/P1b2PPP/R5K1 w - - 0 19",
   "orient": "w",
   "line": [
    "a1c1"
   ],
   "skill": "Attività e coordinazione dei pezzi",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "a1",
   "ok": "Esatto: Tc1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Attività e coordinazione dei pezzi",
     "q": "Quale frase descrive «Attività e coordinazione dei pezzi»?",
     "opts": [
      "Come occuparle con le Torri, raddoppiarle e penetrare alla settima traversa.",
      "Forza e debolezza del pedone di donna isolato: quando giocare per l'attacco e quando puntare al finale.",
      "Pezzi attivi che combinano le loro opzioni creano minacce che nessuno farebbe da solo: contano i ruoli."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Attività e coordinazione dei pezzi»: pezzi attivi che combinano le loro opzioni creano minacce che nessuno farebbe da solo: contano i ruoli."
    },
    {
     "type": "play",
     "fen": "r5k1/pn1qr1pp/2pp4/5p1N/bP3R2/4BQ2/P4PPP/2R3K1 w - - 2 22",
     "orient": "w",
     "line": [
      "f4f5"
     ],
     "alternative": [
      "e3d4"
     ],
     "skill": "Attività e coordinazione dei pezzi",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Txf5 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "r5k1/pn2q1rp/2pp3B/5R2/bP6/5Q2/P4PPP/2R3K1 w - - 2 25",
     "answer": "g7",
     "casaVuota": false,
     "skill": "Attività e coordinazione dei pezzi",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Axg7.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Attività e coordinazione dei pezzi",
     "q": "A quale argomento corrisponde: «Pezzi attivi che combinano le loro opzioni creano minacce che nessuno farebbe da solo: contano i ruoli.»?",
     "opts": [
      "Valutare una posizione",
      "Il blocco del pedone passato",
      "Attività e coordinazione dei pezzi"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Attività e coordinazione dei pezzi»."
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
