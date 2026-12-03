/* Unità «I pedoni sospesi» (livello 4) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "pedoni-sospesi",
 "livello": 4,
 "titolo": "I pedoni sospesi",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQ - 1 7",
  "orient": "w",
  "arrows": [
   [
    "a1",
    "c1"
   ]
  ],
  "hl": [
   "c1"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "I pedoni sospesi",
   "type": "theory",
   "fen": "r2q1rk1/pbpnbppp/1p3n2/3p2B1/Q2P4/2N1PN2/PP3PPP/2R1KB1R w K - 2 10",
   "orient": "w",
   "arrows": [
    [
     "f1",
     "a6"
    ]
   ],
   "hl": [
    "a6"
   ],
   "html": "<p>I pedoni sospesi sono due pedoni affiancati, di solito in c5 e d5 (o c4 e d4), senza pedoni amici sulle colonne b ed e. Insieme controllano quattro case centrali e danno spazio ai pezzi, ma nessun pedone può difenderli: a proteggerli devono essere i pezzi.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r2r2k1/p3bppp/1q3n2/3p4/2pN4/2N1P3/PP2QPPP/2RR2K1 b - - 3 17",
   "orient": "b",
   "arrows": [
    [
     "e7",
     "b4"
    ]
   ],
   "hl": [
    "b4"
   ],
   "html": "<p>Chi li possiede cerca attività e il momento giusto per avanzarne uno. Quando uno avanza la coppia si trasforma: l&#39;altro può diventare un pedone passato oppure una debolezza, perciò la spinta deve portare qualcosa in cambio, come una colonna, un passato o un attacco. L&#39;avversario attacca i pedoni con i pezzi pesanti, scambia chi li difende e punta a provocare una spinta prematura.</p><div class=\"callout\">Due pedoni vicini al centro, senza pedoni amici sulle colonne accanto: controllano molte case ma richiedono pezzi che li proteggano.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQ - 1 7",
   "answer": "c1",
   "casaVuota": true,
   "skill": "I pedoni sospesi",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>i pedoni sospesi</b>.</p>",
   "ok": "Esatto: Tc1.",
   "hint": "Due pedoni vicini al centro, senza pedoni amici sulle colonne accanto: controllano molte case ma richiedono pezzi che li proteggano."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r2q1rk1/pbpnbppp/1p3n2/3p2B1/Q2P4/2N1PN2/PP3PPP/2R1KB1R w K - 2 10",
   "orient": "w",
   "line": [
    "f1a6"
   ],
   "alternative": [
    "f1e2",
    "f1d3"
   ],
   "skill": "I pedoni sospesi",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: i pedoni sospesi."
   ],
   "hintSq": "f1",
   "ok": "Esatto: Aa6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r2r2k1/p3bppp/1q3n2/3p4/2pN4/2N1P3/PP2QPPP/2RR2K1 b - - 3 17",
   "orient": "b",
   "line": [
    "e7b4"
   ],
   "alternative": [
    "a8c8",
    "h7h6"
   ],
   "skill": "I pedoni sospesi",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "e7",
   "ok": "Esatto: Ab4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "2rr2k1/p4ppp/1q6/3n4/2pN4/2R1P3/P3QPPP/3R2K1 w - - 1 22",
   "orient": "w",
   "arrows": [
    [
     "c3",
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
   "start": "r4rk1/p3bppp/1q3n2/3p4/2p5/2N1PN2/PP2QPPP/2R2RK1 w - - 0 16",
   "meta": "Bernstein – Capablanca, 1914. Una partita che mostra bene il tema «I pedoni sospesi»: due pedoni vicini al centro, senza pedoni amici sulle colonne accanto: controllano molte case ma richiedono pezzi che li proteggano.",
   "moves": [
    "Rfd1",
    "Rfd8",
    "Nd4",
    "Bb4",
    "b3",
    "Rac8",
    "bxc4",
    "dxc4"
   ],
   "note": {
    "4": "Una scelta tipica del tema «i pedoni sospesi»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "2rr2k1/p4ppp/1q6/3n4/2pN4/2R1P3/P3QPPP/3R2K1 w - - 1 22",
   "orient": "w",
   "line": [
    "c3c2"
   ],
   "alternative": [
    "c3c1",
    "c3a3"
   ],
   "skill": "I pedoni sospesi",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "c3",
   "ok": "Esatto: Tc2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "I pedoni sospesi",
     "q": "Quale frase descrive «I pedoni sospesi»?",
     "opts": [
      "Un pedone spinto in territorio nemico che non si riesce a eliminare: vale per le case che controlla.",
      "Due pedoni vicini al centro, senza pedoni amici sulle colonne accanto: controllano molte case ma richiedono pezzi che li proteggano.",
      "Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «I pedoni sospesi»: due pedoni vicini al centro, senza pedoni amici sulle colonne accanto: controllano molte case ma richiedono pezzi che li proteggano."
    },
    {
     "type": "play",
     "fen": "3r2k1/p1r2ppp/1q6/1N1n4/8/2p1P3/P1R1QPPP/2R3K1 b - - 7 26",
     "orient": "b",
     "line": [
      "c7c5"
     ],
     "alternative": [
      "c7c6",
      "c7c8"
     ],
     "skill": "I pedoni sospesi",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Tc5 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "3r2k1/p4ppp/1q6/8/8/2R1P3/P3QPPP/6K1 b - - 0 29",
     "answer": "b2",
     "casaVuota": true,
     "skill": "I pedoni sospesi",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Db2.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "I pedoni sospesi",
     "q": "A quale argomento corrisponde: «Due pedoni vicini al centro, senza pedoni amici sulle colonne accanto: controllano molte case ma richiedono pezzi che li proteggano.»?",
     "opts": [
      "Le isole di pedoni",
      "I pedoni sospesi",
      "Le catene di pedoni"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «I pedoni sospesi»."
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
