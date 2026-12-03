/* Unità «Eliminare il difensore: la versione strategica» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "eliminare-il-difensore-strategia",
 "livello": 5,
 "titolo": "Eliminare il difensore: la versione strategica",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bq1rk1/1p1nbppp/p1p1pn2/6B1/P1pP4/2NBPN2/1P3PPP/R2Q1RK1 w - - 0 10",
  "orient": "w",
  "arrows": [
   [
    "d3",
    "c4"
   ]
  ],
  "hl": [
   "c4"
  ]
 },
 "passi": [
  {
   "kind": "Teoria",
   "title": "Eliminare il difensore: la versione strategica",
   "type": "theory",
   "fen": "r1b2rk1/1p2qpp1/pn2p2p/7n/P1B5/2N1PN2/1P1RQPPP/3R2K1 b - - 3 17",
   "orient": "b",
   "arrows": [
    [
     "e7",
     "c5"
    ]
   ],
   "hl": [
    "c5"
   ],
   "html": "<p>Ogni difesa poggia su pochi pezzi: quello che protegge un pedone, quello che controlla una casa d&#39;entrata, quello che impedisce un sacrificio. Eliminare il difensore significa scambiare, deviare o scacciare quel pezzo, in modo che ciò che proteggeva resti senza protezione.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1n2rk1/1p3pp1/p4n1p/P3p3/4P1b1/2N1PN2/BP1R2PP/2R3K1 b - - 2 23",
   "orient": "b",
   "arrows": [
    [
     "g4",
     "f3"
    ]
   ],
   "hl": [
    "f3"
   ],
   "html": "<p>Il metodo ha due tempi. Prima ci si chiede che cosa difende ogni pezzo avversario: se uno svolge un compito importante e nessun altro può sostituirlo, è il bersaglio. Poi si cerca come toglierlo: uno scambio, un pedone che lo attacca, uno scacco. Prima di cominciare ci si assicura di poter sfruttare ciò che rimane scoperto. L&#39;idea vale anche nel finale.</p><div class=\"callout\">Ogni difesa poggia su pochi pezzi precisi: si scambiano, si allontanano o si deviano per lasciare scoperto l&#39;obiettivo.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bq1rk1/1p1nbppp/p1p1pn2/6B1/P1pP4/2NBPN2/1P3PPP/R2Q1RK1 w - - 0 10",
   "answer": "c4",
   "casaVuota": false,
   "skill": "Eliminare il difensore: la versione strategica",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>eliminare il difensore: la versione strategica</b>.</p>",
   "ok": "Esatto: Axc4.",
   "hint": "Ogni difesa poggia su pochi pezzi precisi: si scambiano, si allontanano o si deviano per lasciare scoperto l&#39;obiettivo."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1b2rk1/1p2qpp1/pn2p2p/7n/P1B5/2N1PN2/1P1RQPPP/3R2K1 b - - 3 17",
   "orient": "b",
   "line": [
    "e7c5"
   ],
   "alternative": [
    "h5f6",
    "b6c4"
   ],
   "skill": "Eliminare il difensore: la versione strategica",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: eliminare il difensore: la versione strategica."
   ],
   "hintSq": "e7",
   "ok": "Esatto: Dc5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1n2rk1/1p3pp1/p4n1p/P3p3/4P1b1/2N1PN2/BP1R2PP/2R3K1 b - - 2 23",
   "orient": "b",
   "line": [
    "g4f3"
   ],
   "alternative": [
    "f8e8"
   ],
   "skill": "Eliminare il difensore: la versione strategica",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "g4",
   "ok": "Esatto: Axf3 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "5r1k/1pR5/p4p1p/n2Bp3/4P3/4PP2/1P3K1P/8 b - - 2 32",
   "orient": "b",
   "arrows": [
    [
     "b7",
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
   "start": "r4rk1/1p3pp1/pn3n1p/4p3/P3P1b1/2N1PN2/BP1R2PP/3R2K1 w - - 1 22",
   "meta": "Botvinnik – Sorokin, 1931. Una partita che mostra bene il tema «Eliminare il difensore: la versione strategica»: ogni difesa poggia su pochi pezzi precisi: si scambiano, si allontanano o si deviano per lasciare scoperto l'obiettivo.",
   "moves": [
    "a5",
    "Nc8",
    "Rc1",
    "Bxf3",
    "gxf3",
    "Ne7",
    "Nd5",
    "Nc6"
   ],
   "note": {
    "4": "Una scelta tipica del tema «eliminare il difensore: la versione strategica»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "5r1k/1pR5/p4p1p/n2Bp3/4P3/4PP2/1P3K1P/8 b - - 2 32",
   "orient": "b",
   "line": [
    "b7b5"
   ],
   "skill": "Eliminare il difensore: la versione strategica",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "b7",
   "ok": "Esatto: b5 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "Eliminare il difensore: la versione strategica",
     "q": "Quale frase descrive «Eliminare il difensore: la versione strategica»?",
     "opts": [
      "Quando i due Alfieri valgono più di Alfiere e Cavallo, e come sfruttarli nelle posizioni aperte.",
      "Ogni difesa poggia su pochi pezzi precisi: si scambiano, si allontanano o si deviano per lasciare scoperto l'obiettivo.",
      "Un Alfiere vale quanto i pedoni sul suo colore gli permettono. Come migliorarlo o scambiarlo."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «Eliminare il difensore: la versione strategica»: ogni difesa poggia su pochi pezzi precisi: si scambiano, si allontanano o si deviano per lasciare scoperto l'obiettivo."
    },
    {
     "type": "play",
     "fen": "7k/R7/p4r1p/np1Bp3/4P1KP/1P2P3/8/8 b - - 4 41",
     "orient": "b",
     "line": [
      "f6b6"
     ],
     "skill": "Eliminare il difensore: la versione strategica",
     "q": "Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Tb6 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "5r1k/6R1/p5BK/1p2p3/4P2P/1n2P3/8/8 w - - 5 52",
     "answer": "f7",
     "casaVuota": true,
     "skill": "Eliminare il difensore: la versione strategica",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Af7.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "Eliminare il difensore: la versione strategica",
     "q": "A quale argomento corrisponde: «Ogni difesa poggia su pochi pezzi precisi: si scambiano, si allontanano o si deviano per lasciare scoperto l'obiettivo.»?",
     "opts": [
      "Il cuneo di pedone",
      "Eliminare il difensore: la versione strategica",
      "Il pedone passato protetto"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «Eliminare il difensore: la versione strategica»."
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
