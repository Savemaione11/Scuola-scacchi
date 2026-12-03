/* Unità «Controllare il centro a distanza» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "centro-a-distanza",
 "livello": 5,
 "titolo": "Controllare il centro a distanza",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r2qk2r/pp1bbppp/2n1pn2/1Bpp4/8/1P1PPN2/PBPN1PPP/R2Q1RK1 b kq - 2 8",
  "orient": "b",
  "arrows": [
   [
    "e8",
    "g8"
   ]
  ],
  "hl": [
   "g8"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Controllare il centro a distanza",
   "type": "theory",
   "fen": "r2q1rk1/pp2bppp/2b1pn2/2pp4/8/1P1PPN2/PBPN1PPP/R2Q1RK1 w - - 0 10",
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
   "html": "<p>Controllare il centro a distanza significa sorvegliare le case centrali con pezzi e pedoni d&#39;ala invece di occuparle subito con i pedoni. Un Alfiere in fianchetto guarda il centro lungo la diagonale, un Cavallo in f3 controlla d4 ed e5, i pedoni in c4 o f4 attaccano d5 o e5 di fianco. Se l&#39;avversario occupa il centro con i pedoni, quei pedoni diventano bersagli: vanno difesi e non possono avanzare senza lasciare case dietro di sé.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "2rq1rk1/pp2bppp/2b1p3/2ppn3/8/1P1PPN2/PBP1QPPP/R4RK1 w - - 0 13",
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
   "html": "<p>Non è rinunciare al centro, è seguire un ordine: prima si sorveglia la casa, poi la si occupa con un pezzo, e solo quando nessuno può attaccarla avanzano i propri pedoni. La pressione deve essere reale: se l&#39;avversario consolida il centro senza pagare nulla, ha più spazio e pezzi migliori.</p><div class=\"callout\">Si sorvegliano le case centrali con pezzi e pedoni d&#39;ala invece di occuparle subito: i pedoni avversari diventano bersagli.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "r2qk2r/pp1bbppp/2n1pn2/1Bpp4/8/1P1PPN2/PBPN1PPP/R2Q1RK1 b kq - 2 8",
   "answer": "g8",
   "casaVuota": true,
   "skill": "Controllare il centro a distanza",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>controllare il centro a distanza</b>.</p>",
   "ok": "Esatto: O-O.",
   "hint": "Si sorvegliano le case centrali con pezzi e pedoni d&#39;ala invece di occuparle subito: i pedoni avversari diventano bersagli."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r2q1rk1/pp2bppp/2b1pn2/2pp4/8/1P1PPN2/PBPN1PPP/R2Q1RK1 w - - 0 10",
   "orient": "w",
   "line": [
    "f3e5"
   ],
   "alternative": [
    "d3d4",
    "d1e2"
   ],
   "skill": "Controllare il centro a distanza",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: controllare il centro a distanza."
   ],
   "hintSq": "f3",
   "ok": "Esatto: Ce5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "2rq1rk1/pp2bppp/2b1p3/2ppn3/8/1P1PPN2/PBP1QPPP/R4RK1 w - - 0 13",
   "orient": "w",
   "line": [
    "f3e5"
   ],
   "skill": "Controllare il centro a distanza",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "f3",
   "ok": "Esatto: Cxe5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "2rqbrk1/pp2bppp/4p3/2ppN3/6Q1/1P1PP3/PBP2PPP/R4RK1 b - - 2 14",
   "orient": "b",
   "arrows": [
    [
     "f7",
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
   "start": "r2q1rk1/pp1nbppp/2b1p3/2ppN3/8/1P1PPN2/PBP2PPP/R2Q1RK1 b - - 3 11",
   "meta": "Nimzowitsch – Wolf, 1923. Una partita che mostra bene il tema «Controllare il centro a distanza»: si sorvegliano le case centrali con pezzi e pedoni d'ala invece di occuparle subito: i pedoni avversari diventano bersagli.",
   "moves": [
    "Rc8",
    "Qe2",
    "Nxe5",
    "Nxe5",
    "Be8",
    "Qg4",
    "f5",
    "Qe2"
   ],
   "note": {
    "4": "Una scelta tipica del tema «controllare il centro a distanza»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "2rqbrk1/pp2bppp/4p3/2ppN3/6Q1/1P1PP3/PBP2PPP/R4RK1 b - - 2 14",
   "orient": "b",
   "line": [
    "f7f5"
   ],
   "alternative": [
    "d5d4",
    "e7f6"
   ],
   "skill": "Controllare il centro a distanza",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "f7",
   "ok": "Esatto: f5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Controllare il centro a distanza",
     "q": "Quale frase descrive «Controllare il centro a distanza»?",
     "opts": [
      "Forza e debolezza del pedone di donna isolato: quando giocare per l'attacco e quando puntare al finale.",
      "Si sorvegliano le case centrali con pezzi e pedoni d'ala invece di occuparle subito: i pedoni avversari diventano bersagli.",
      "Come occuparle con le Torri, raddoppiarle e penetrare alla settima traversa."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Controllare il centro a distanza»: si sorvegliano le case centrali con pezzi e pedoni d'ala invece di occuparle subito: i pedoni avversari diventano bersagli."
    },
    {
     "type": "play",
     "fen": "2rqbrk1/pp4pp/4pb2/2ppNp2/8/1P1PP3/PBP1QPPP/R4RK1 w - - 2 16",
     "orient": "w",
     "line": [
      "c2c4"
     ],
     "alternative": [
      "f2f4",
      "a2a4"
     ],
     "skill": "Controllare il centro a distanza",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: c4 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "3rb1k1/ppr1q1pp/4pb2/2p1Np2/2p2P2/1P1PP2P/PB2QRPK/6R1 w - - 0 22",
     "answer": "c4",
     "casaVuota": false,
     "skill": "Controllare il centro a distanza",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: bxc4.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Controllare il centro a distanza",
     "q": "A quale argomento corrisponde: «Si sorvegliano le case centrali con pezzi e pedoni d'ala invece di occuparle subito: i pedoni avversari diventano bersagli.»?",
     "opts": [
      "Il blocco del pedone passato",
      "Controllare il centro a distanza",
      "Valutare una posizione"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Controllare il centro a distanza»."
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
