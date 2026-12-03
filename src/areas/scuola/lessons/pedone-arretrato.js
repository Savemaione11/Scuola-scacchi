/* Unità «Il pedone arretrato» (livello 4) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "pedone-arretrato",
 "livello": 4,
 "titolo": "Il pedone arretrato",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqkb1r/1pp2ppp/p1n2n2/3p4/3P4/P1N2N2/1P2PPPP/R1BQKB1R w KQkq - 0 7",
  "orient": "w",
  "arrows": [
   [
    "c1",
    "g5"
   ]
  ],
  "hl": [
   "g5"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Il pedone arretrato",
   "type": "theory",
   "fen": "r2q1rk1/1ppn1pp1/p1n1b2p/3p4/3P4/P1NBPNP1/1P3PP1/2RQ1RK1 b - - 0 14",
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
   "html": "<p>Un pedone è arretrato quando i pedoni vicini sono avanzati e nessuno può più difenderlo o appoggiarne l&#39;avanzata. Di solito si trova su una colonna semiaperta, dove le Torri avversarie lo attaccano, e la casa davanti non è controllata da nessun pedone amico.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r2q1rk1/4npp1/b1p4p/1pNp4/P1nP4/3BPNP1/2Q2PP1/2R2RK1 w - - 0 22",
   "orient": "w",
   "arrows": [
    [
     "c1",
     "a1"
    ]
   ],
   "hl": [
    "a1"
   ],
   "html": "<p>Il piano contro di lui ha tre tempi. Prima gli si impedisce di avanzare, perché se avanza e viene scambiato la debolezza sparisce. Poi si occupa la casa davanti con un pezzo, meglio un Cavallo. Infine si attacca lungo la colonna e, quando l&#39;avversario è costretto a difenderlo con i pezzi, si apre un secondo fronte. Chi lo ha cerca la spinta liberatoria o il gioco altrove.</p><div class=\"callout\">Un pedone che i vicini hanno superato e che non può più essere difeso né spinto in sicurezza: bersaglio ideale sulla colonna semiaperta.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqkb1r/1pp2ppp/p1n2n2/3p4/3P4/P1N2N2/1P2PPPP/R1BQKB1R w KQkq - 0 7",
   "answer": "g5",
   "casaVuota": true,
   "skill": "Il pedone arretrato",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>il pedone arretrato</b>.</p>",
   "ok": "Esatto: Ag5.",
   "hint": "Un pedone che i vicini hanno superato e che non può più essere difeso né spinto in sicurezza: bersaglio ideale sulla colonna semiaperta."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r2q1rk1/1ppn1pp1/p1n1b2p/3p4/3P4/P1NBPNP1/1P3PP1/2RQ1RK1 b - - 0 14",
   "orient": "b",
   "line": [
    "c6e7"
   ],
   "alternative": [
    "f8e8",
    "a8c8"
   ],
   "skill": "Il pedone arretrato",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: il pedone arretrato."
   ],
   "hintSq": "c6",
   "ok": "Esatto: Ce7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r2q1rk1/4npp1/b1p4p/1pNp4/P1nP4/3BPNP1/2Q2PP1/2R2RK1 w - - 0 22",
   "orient": "w",
   "line": [
    "c1a1"
   ],
   "skill": "Il pedone arretrato",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "c1",
   "ok": "Esatto: Ta1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "3r2k1/1q3pp1/2p4p/1bQpNB2/n2P2P1/4P3/5PP1/1R4K1 w - - 5 34",
   "orient": "w",
   "arrows": [
    [
     "c5",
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
   "start": "r2q1rk1/4npp1/P1p1b2p/1pNp4/2nP4/P2BPNP1/2Q2PP1/2R2RK1 b - - 0 20",
   "meta": "Kasparov – Yermolinsky, 1996. Una partita che mostra bene il tema «Il pedone arretrato»: un pedone che i vicini hanno superato e che non può più essere difeso né spinto in sicurezza: bersaglio ideale sulla colonna semiaperta.",
   "moves": [
    "Bc8",
    "a4",
    "Bxa6",
    "Ra1",
    "Qd6",
    "axb5",
    "Bxb5",
    "Qc3"
   ],
   "note": {
    "4": "Una scelta tipica del tema «il pedone arretrato»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "3r2k1/1q3pp1/2p4p/1bQpNB2/n2P2P1/4P3/5PP1/1R4K1 w - - 5 34",
   "orient": "w",
   "line": [
    "c5c2"
   ],
   "skill": "Il pedone arretrato",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "c5",
   "ok": "Esatto: Dc2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Il pedone arretrato",
     "q": "Quale frase descrive «Il pedone arretrato»?",
     "opts": [
      "Un Alfiere vale quanto i pedoni sul suo colore gli permettono. Come migliorarlo o scambiarlo.",
      "Quando i due Alfieri valgono più di Alfiere e Cavallo, e come sfruttarli nelle posizioni aperte.",
      "Un pedone che i vicini hanno superato e che non può più essere difeso né spinto in sicurezza: bersaglio ideale sulla colonna semiaperta."
     ],
     "answer": 2,
     "ok": "Giusto.",
     "bad": "È «Il pedone arretrato»: un pedone che i vicini hanno superato e che non può più essere difeso né spinto in sicurezza: bersaglio ideale sulla colonna semiaperta."
    },
    {
     "type": "play",
     "fen": "4r1k1/2q3p1/1np2pQp/3p4/3P1NP1/4P3/5PP1/1R4K1 b - - 7 41",
     "orient": "b",
     "line": [
      "e8e7"
     ],
     "alternative": [
      "e8b8"
     ],
     "skill": "Il pedone arretrato",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Te7 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "1Q3nk1/R5p1/2pr1p1p/3p4/3P1Nq1/4P3/5PP1/6K1 b - - 1 50",
     "answer": "d7",
     "casaVuota": true,
     "skill": "Il pedone arretrato",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Td7.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Il pedone arretrato",
     "q": "A quale argomento corrisponde: «Un pedone che i vicini hanno superato e che non può più essere difeso né spinto in sicurezza: bersaglio ideale sulla colonna semiaperta.»?",
     "opts": [
      "Il pedone passato protetto",
      "Il cuneo di pedone",
      "Il pedone arretrato"
     ],
     "answer": 2,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Il pedone arretrato»."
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
