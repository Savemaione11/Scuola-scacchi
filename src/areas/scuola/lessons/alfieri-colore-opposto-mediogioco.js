/* Unità «Alfieri di colore opposto nel mediogioco» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "alfieri-colore-opposto-mediogioco",
 "livello": 5,
 "titolo": "Alfieri di colore opposto nel mediogioco",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "rnbq1rk1/p1p2ppp/1p2pn2/3p4/1bPP4/2NBPN2/PP3PPP/R1BQK2R w KQ - 0 7",
  "orient": "w",
  "arrows": [
   [
    "e1",
    "g1"
   ]
  ],
  "hl": [
   "g1"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Alfieri di colore opposto nel mediogioco",
   "type": "theory",
   "fen": "rn1q1rk1/pbp2ppp/1p2pn2/8/2pP4/P1PBPN2/5PPP/R1BQ1RK1 w - - 0 10",
   "orient": "w",
   "arrows": [
    [
     "d3",
     "c4"
    ]
   ],
   "hl": [
    "c4"
   ],
   "html": "<p>Con alfieri di colore opposto ognuno regna sulle case del proprio colore e l&#39;avversario non può contenderle con il suo Alfiere. Nel finale questo favorisce la difesa, perché il più debole blocca i pedoni su case che l&#39;Alfiere attaccante non tocca. Nel mediogioco succede il contrario: l&#39;attaccante gioca quasi con un pezzo in più sulle case del suo Alfiere, perché l&#39;Alfiere avversario non può aiutare a difenderle.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r2q1rk1/pb1n1ppp/1p2p3/2p5/3Pn3/P1PBPN2/5PPP/R1BQR1K1 w - - 4 13",
   "orient": "w",
   "arrows": [
    [
     "c1",
     "b2"
    ]
   ],
   "hl": [
    "b2"
   ],
   "html": "<p>Per attaccare si tengono Donne e Torri, si sceglie il colore d&#39;attacco, quello del proprio Alfiere, e si piazzano i pezzi pesanti su case di quel colore. Chi difende cerca di chiudere la diagonale con pedoni su quel colore e di scambiare i pezzi pesanti.</p><div class=\"callout\">Nel mediogioco l&#39;attaccante gioca quasi un pezzo in più sulle case del proprio Alfiere: si tengono Donne e Torri.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "rnbq1rk1/p1p2ppp/1p2pn2/3p4/1bPP4/2NBPN2/PP3PPP/R1BQK2R w KQ - 0 7",
   "answer": "g1",
   "casaVuota": true,
   "skill": "Alfieri di colore opposto nel mediogioco",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>Alfieri di colore opposto nel mediogioco</b>.</p>",
   "ok": "Esatto: O-O.",
   "hint": "Nel mediogioco l&#39;attaccante gioca quasi un pezzo in più sulle case del proprio Alfiere: si tengono Donne e Torri."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "rn1q1rk1/pbp2ppp/1p2pn2/8/2pP4/P1PBPN2/5PPP/R1BQ1RK1 w - - 0 10",
   "orient": "w",
   "line": [
    "d3c4"
   ],
   "skill": "Alfieri di colore opposto nel mediogioco",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: Alfieri di colore opposto nel mediogioco."
   ],
   "hintSq": "d3",
   "ok": "Esatto: Axc4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r2q1rk1/pb1n1ppp/1p2p3/2p5/3Pn3/P1PBPN2/5PPP/R1BQR1K1 w - - 4 13",
   "orient": "w",
   "line": [
    "c1b2"
   ],
   "alternative": [
    "c3c4",
    "d1c2"
   ],
   "skill": "Alfieri di colore opposto nel mediogioco",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "c1",
   "ok": "Esatto: Ab2 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "3q1rk1/1brn1p1p/1p1np1pQ/2p1N3/2PP4/3BP3/1B3PPP/R3R1K1 b - - 1 20",
   "orient": "b",
   "arrows": [
    [
     "d7",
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
   "start": "rn1q1rk1/pb3ppp/1p2pn2/2p5/3P4/P1PBPN2/5PPP/R1BQ1RK1 b - - 1 11",
   "meta": "Taimanov – Averbakh, 1953. Una partita che mostra bene il tema «Alfieri di colore opposto nel mediogioco»: nel mediogioco l'attaccante gioca quasi un pezzo in più sulle case del proprio Alfiere: si tengono Donne e Torri.",
   "moves": [
    "Nbd7",
    "Re1",
    "Ne4",
    "Bb2",
    "Rc8",
    "c4",
    "Ndf6",
    "Ne5"
   ],
   "note": {
    "4": "Una scelta tipica del tema «Alfieri di colore opposto nel mediogioco»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "3q1rk1/1brn1p1p/1p1np1pQ/2p1N3/2PP4/3BP3/1B3PPP/R3R1K1 b - - 1 20",
   "orient": "b",
   "line": [
    "d7e5"
   ],
   "alternative": [
    "c5d4"
   ],
   "skill": "Alfieri di colore opposto nel mediogioco",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "d7",
   "ok": "Esatto: Cxe5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Alfieri di colore opposto nel mediogioco",
     "q": "Quale frase descrive «Alfieri di colore opposto nel mediogioco»?",
     "opts": [
      "Nel mediogioco l'attaccante gioca quasi un pezzo in più sulle case del proprio Alfiere: si tengono Donne e Torri.",
      "Un Alfiere vale quanto i pedoni sul suo colore gli permettono. Come migliorarlo o scambiarlo.",
      "Quando i due Alfieri valgono più di Alfiere e Cavallo, e come sfruttarli nelle posizioni aperte."
     ],
     "answer": 0,
     "ok": "Giusto.",
     "bad": "È «Alfieri di colore opposto nel mediogioco»: nel mediogioco l'attaccante gioca quasi un pezzo in più sulle case del proprio Alfiere: si tengono Donne e Torri."
    },
    {
     "type": "play",
     "fen": "3q1rk1/1b3p1p/1p1Pp1pQ/2p5/2P5/4P3/1B3PPP/3R2K1 b - - 0 26",
     "orient": "b",
     "line": [
      "f7f6"
     ],
     "skill": "Alfieri di colore opposto nel mediogioco",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: f6 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "b",
     "fen": "3q1rk1/3b3p/1p1R1p1Q/2p4p/2P1Pp2/8/1B4P1/6K1 b - - 1 32",
     "answer": "e8",
     "casaVuota": true,
     "skill": "Alfieri di colore opposto nel mediogioco",
     "q": "Muove il Nero. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: De8.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Alfieri di colore opposto nel mediogioco",
     "q": "A quale argomento corrisponde: «Nel mediogioco l'attaccante gioca quasi un pezzo in più sulle case del proprio Alfiere: si tengono Donne e Torri.»?",
     "opts": [
      "Alfieri di colore opposto nel mediogioco",
      "Il pedone passato protetto",
      "Il cuneo di pedone"
     ],
     "answer": 0,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Alfieri di colore opposto nel mediogioco»."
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
