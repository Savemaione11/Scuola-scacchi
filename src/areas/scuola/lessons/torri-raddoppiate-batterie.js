/* Unità «Torri raddoppiate e batterie» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "torri-raddoppiate-batterie",
 "livello": 5,
 "titolo": "Torri raddoppiate e batterie",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbqk2r/pp2nppp/4p3/1NppP3/3P4/8/PPPb1PPP/R2QKBNR w KQkq - 0 7",
  "orient": "w",
  "arrows": [
   [
    "d1",
    "d2"
   ]
  ],
  "hl": [
   "d2"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Torri raddoppiate e batterie",
   "type": "theory",
   "fen": "rn3rk1/p2qnppp/bp2p3/1NppP3/P2P1P2/2P2N2/1P1Q2PP/R3KB1R b KQ a3 0 11",
   "orient": "b",
   "arrows": [
    [
     "b8",
     "c6"
    ]
   ],
   "hl": [
    "c6"
   ],
   "html": "<p>Raddoppiare le Torri significa metterle una dietro l&#39;altra sulla stessa colonna o traversa; la batteria è la stessa idea con la Donna. Il pezzo davanti attacca e quelli dietro lo sostengono, così l&#39;avversario non può scambiare il primo senza che il successivo prenda il suo posto. Contro un punto fisso ogni pezzo in più costringe il difensore ad aggiungerne uno.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1n2rk1/pq4pp/Ppn1p3/3pPp2/1P1P1P2/5N2/3Q2PP/R3KB1R b KQ - 0 17",
   "orient": "b",
   "arrows": [
    [
     "b7",
     "f7"
    ]
   ],
   "hl": [
    "f7"
   ],
   "html": "<p>Conta l&#39;ordine. Se il bersaglio è molto difeso, avanti vanno le Torri e dietro la Donna, che è il pezzo più prezioso e non deve essere scambiata per prima. Se c&#39;è una casa d&#39;entrata vicino al Re, la Donna può stare davanti con le Torri a sostenerla. Una batteria non vince da sola: bisogna prima limitare i pezzi avversari e spesso servono due bersagli.</p><div class=\"callout\">Pezzi in fila sulla stessa linea: il primo attacca, gli altri sostengono. L&#39;ordine decide chi si scambia per primo.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbqk2r/pp2nppp/4p3/1NppP3/3P4/8/PPPb1PPP/R2QKBNR w KQkq - 0 7",
   "answer": "d2",
   "casaVuota": false,
   "skill": "Torri raddoppiate e batterie",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>Torri raddoppiate e batterie</b>.</p>",
   "ok": "Esatto: Dxd2.",
   "hint": "Pezzi in fila sulla stessa linea: il primo attacca, gli altri sostengono. L&#39;ordine decide chi si scambia per primo."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "rn3rk1/p2qnppp/bp2p3/1NppP3/P2P1P2/2P2N2/1P1Q2PP/R3KB1R b KQ a3 0 11",
   "orient": "b",
   "line": [
    "b8c6"
   ],
   "alternative": [
    "c5d4",
    "c5c4"
   ],
   "skill": "Torri raddoppiate e batterie",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: Torri raddoppiate e batterie."
   ],
   "hintSq": "b8",
   "ok": "Esatto: Cbc6 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1n2rk1/pq4pp/Ppn1p3/3pPp2/1P1P1P2/5N2/3Q2PP/R3KB1R b KQ - 0 17",
   "orient": "b",
   "line": [
    "b7f7"
   ],
   "skill": "Torri raddoppiate e batterie",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "b7",
   "ok": "Esatto: Df7 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r4rk1/p3nqp1/Ppn1p2p/1B1pPp2/1P1P1P2/5N2/3Q2PP/R1R3K1 b - - 1 20",
   "orient": "b",
   "arrows": [
    [
     "f8",
     "c8"
    ]
   ],
   "hl": [
    "c8"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1n2rk1/pb1q2pp/1pnNp3/P2pPp2/1P1P1P2/5N2/3Q2PP/R3KB1R w KQ - 1 16",
   "meta": "Alekhine – Nimzowitsch, 1930. Una partita che mostra bene il tema «Torri raddoppiate e batterie»: pezzi in fila sulla stessa linea: il primo attacca, gli altri sostengono. L'ordine decide chi si scambia per primo.",
   "moves": [
    "Nxb7",
    "Qxb7",
    "a6",
    "Qf7",
    "Bb5",
    "N8e7",
    "O-O",
    "h6"
   ],
   "note": {
    "4": "Una scelta tipica del tema «Torri raddoppiate e batterie»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r4rk1/p3nqp1/Ppn1p2p/1B1pPp2/1P1P1P2/5N2/3Q2PP/R1R3K1 b - - 1 20",
   "orient": "b",
   "line": [
    "f8c8"
   ],
   "skill": "Torri raddoppiate e batterie",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "f8",
   "ok": "Esatto: Tfc8 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Torri raddoppiate e batterie",
     "q": "Quale frase descrive «Torri raddoppiate e batterie»?",
     "opts": [
      "Meno isole significano struttura migliore, ma spesso le isole sono il prezzo di un vantaggio altrove.",
      "Pezzi in fila sulla stessa linea: il primo attacca, gli altri sostengono. L'ordine decide chi si scambia per primo.",
      "Una diagonale di pedoni che si difendono: si attacca dalla parte verso cui punta e si colpisce la base."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Torri raddoppiate e batterie»: pezzi in fila sulla stessa linea: il primo attacca, gli altri sostengono. L'ordine decide chi si scambia per primo."
    },
    {
     "type": "play",
     "fen": "1r4k1/p1rqn1p1/Ppn1p2p/1B1pPp2/1P1P1P2/2R1QN2/6PP/2R3K1 w - - 10 25",
     "orient": "w",
     "line": [
      "c1c2"
     ],
     "skill": "Torri raddoppiate e batterie",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: T1c2 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "2r1k3/p1rqn1p1/P1n1p2p/3pPp2/BP1P1P2/2R2N2/2R3PP/2Q3K1 b - - 2 29",
     "answer": "d8",
     "casaVuota": true,
     "skill": "Torri raddoppiate e batterie",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Rd8.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Torri raddoppiate e batterie",
     "q": "A quale argomento corrisponde: «Pezzi in fila sulla stessa linea: il primo attacca, gli altri sostengono. L'ordine decide chi si scambia per primo.»?",
     "opts": [
      "I complessi di colore",
      "Torri raddoppiate e batterie",
      "Le maggioranze di pedoni"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Torri raddoppiate e batterie»."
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
