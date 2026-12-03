/* Unità «Il Cavallo su un avamposto» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "cavallo-su-avamposto",
 "livello": 5,
 "titolo": "Il Cavallo su un avamposto",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r2q1rk1/1pp2ppp/p1n1pn2/8/Pb1P4/4P3/1P1NNPPP/R1BQ1RK1 b - - 0 11",
  "orient": "b",
  "arrows": [
   [
    "e6",
    "e5"
   ]
  ],
  "hl": [
   "e5"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Il Cavallo su un avamposto",
   "type": "theory",
   "fen": "r2qr1k1/1pp2ppp/p1n2n2/4p3/Pb1P4/4PN2/1P2NPPP/R1BQ1RK1 w - - 2 13",
   "orient": "w",
   "arrows": [
    [
     "c1",
     "d2"
    ]
   ],
   "hl": [
    "d2"
   ],
   "html": "<p>Un Cavallo su un avamposto si elimina solo scambiandolo. Se un pedone lo sostiene è quasi indistruttibile, e da lì controlla otto case, taglia le comunicazioni tra i pezzi avversari e prepara l&#39;attacco.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r2qr1k1/1pp2ppp/p1nb1n2/4p3/P2P4/4PNN1/1P1B1PPP/R2Q1RK1 b - - 5 14",
   "orient": "b",
   "arrows": [
    [
     "e5",
     "e4"
    ]
   ],
   "hl": [
    "e4"
   ],
   "html": "<p>L&#39;ordine è questo. Prima si crea l&#39;avamposto, con un&#39;avanzata o uno scambio di pedoni che mette la casa fuori dalla portata dei pedoni nemici. Poi si eliminano i pezzi che potrebbero scambiare il Cavallo, soprattutto l&#39;Alfiere del colore della casa. Infine si porta il Cavallo, anche con più mosse, e lo si usa.</p><div class=\"callout\">Un Cavallo sostenuto da un pedone su una casa che nessun pedone avversario attacca è quasi indistruttibile.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "b",
   "fen": "r2q1rk1/1pp2ppp/p1n1pn2/8/Pb1P4/4P3/1P1NNPPP/R1BQ1RK1 b - - 0 11",
   "answer": "e5",
   "casaVuota": true,
   "skill": "Il Cavallo su un avamposto",
   "html": "<p>Muove il Nero. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il Cavallo su un avamposto</b>.</p>",
   "ok": "Esatto: e5.",
   "hint": "Un Cavallo sostenuto da un pedone su una casa che nessun pedone avversario attacca è quasi indistruttibile."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r2qr1k1/1pp2ppp/p1n2n2/4p3/Pb1P4/4PN2/1P2NPPP/R1BQ1RK1 w - - 2 13",
   "orient": "w",
   "line": [
    "c1d2"
   ],
   "alternative": [
    "d1b3",
    "d4e5"
   ],
   "skill": "Il Cavallo su un avamposto",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il Cavallo su un avamposto."
   ],
   "hintSq": "c1",
   "ok": "Esatto: Ad2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r2qr1k1/1pp2ppp/p1nb1n2/4p3/P2P4/4PNN1/1P1B1PPP/R2Q1RK1 b - - 5 14",
   "orient": "b",
   "line": [
    "e5e4"
   ],
   "alternative": [
    "e5d4"
   ],
   "skill": "Il Cavallo su un avamposto",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "e5",
   "ok": "Esatto: e4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r3r1k1/2pq1ppp/p4n2/1P1n4/1P1Pp3/N3P1P1/3B1PP1/R2Q1RK1 b - - 0 20",
   "orient": "b",
   "arrows": [
    [
     "a6",
     "b5"
    ]
   ],
   "hl": [
    "b5"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r2qr1k1/1pp2ppp/p1n2n2/4p3/Pb1P4/4PN2/1P2NPPP/R1BQ1RK1 w - - 2 13",
   "meta": "Ahues – Alekhine, 1936. Una partita che mostra bene il tema «Il Cavallo su un avamposto»: un Cavallo sostenuto da un pedone su una casa che nessun pedone avversario attacca è quasi indistruttibile.",
   "moves": [
    "Bd2",
    "Bd6",
    "Ng3",
    "e4",
    "Ne1",
    "Bxg3",
    "hxg3",
    "Ne7"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il Cavallo su un avamposto»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r3r1k1/2pq1ppp/p4n2/1P1n4/1P1Pp3/N3P1P1/3B1PP1/R2Q1RK1 b - - 0 20",
   "orient": "b",
   "line": [
    "a6b5"
   ],
   "skill": "Il Cavallo su un avamposto",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "a6",
   "ok": "Esatto: axb5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il Cavallo su un avamposto",
     "q": "Quale frase descrive «Il Cavallo su un avamposto»?",
     "opts": [
      "Un pedone spinto in territorio nemico che non si riesce a eliminare: vale per le case che controlla.",
      "Un Cavallo sostenuto da un pedone su una casa che nessun pedone avversario attacca è quasi indistruttibile.",
      "Un pedone passato difeso da un altro pedone mantiene il suo valore in ogni finale e costringe l'avversario a bloccarlo."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Il Cavallo su un avamposto»: un Cavallo sostenuto da un pedone su una casa che nessun pedone avversario attacca è quasi indistruttibile."
    },
    {
     "type": "play",
     "fen": "r3r1k1/3q1ppp/2p2n2/1p1n4/1P1Pp3/N3P1P1/3BQPP1/R4RK1 w - - 0 22",
     "orient": "w",
     "line": [
      "a3c2"
     ],
     "alternative": [
      "f1c1"
     ],
     "skill": "Il Cavallo su un avamposto",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Cc2 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "2r3k1/5pp1/2p2r1p/1R1n1q2/1P1Pp1n1/4P1P1/3BQPP1/N1R2K2 w - - 1 28",
     "answer": "c5",
     "casaVuota": true,
     "skill": "Il Cavallo su un avamposto",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Tbc5.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il Cavallo su un avamposto",
     "q": "A quale argomento corrisponde: «Un Cavallo sostenuto da un pedone su una casa che nessun pedone avversario attacca è quasi indistruttibile.»?",
     "opts": [
      "Le isole di pedoni",
      "Il Cavallo su un avamposto",
      "Le catene di pedoni"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il Cavallo su un avamposto»."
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
