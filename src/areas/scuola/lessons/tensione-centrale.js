/* Unità «La tensione centrale» (livello 5) — generata da tools/lezioni/genera.mjs, posizioni verificate col motore. */
export default {
 "id": "tensione-centrale",
 "livello": 5,
 "titolo": "La tensione centrale",
 "temi": [
  "middlegame"
 ],
 "copertina": {
  "fen": "r1bqr1k1/1pp2pp1/pbnp1n1p/4p3/P2PP3/2PBBN1P/1P3PP1/RN1QR1K1 w - - 4 13",
  "orient": "w",
  "arrows": [
   [
    "b1",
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
   "title": "La tensione centrale",
   "type": "theory",
   "fen": "r1bqr1k1/bpp2pp1/p1np1n1p/4p3/P2PP3/2PBBN1P/1PQN1PP1/R3R1K1 b - - 7 14",
   "orient": "b",
   "arrows": [
    [
     "e5",
     "d4"
    ]
   ],
   "hl": [
    "d4"
   ],
   "html": "<p>C&#39;è tensione centrale quando pedoni dei due colori sono a contatto e possono catturarsi, come e4 contro d5 o d4 contro e5. Finché nessuno cattura, entrambi tengono aperte più opzioni e la struttura finale è ancora incerta. Per questo mantenere la tensione è di solito più difficile, e più prezioso, che scioglierla.</p>"
  },
  {
   "kind": "Teoria",
   "title": "Come si usa",
   "type": "theory",
   "fen": "r1bqr1k1/bpp2pp1/p2p1n1p/4n3/P2NP3/2PBB2P/1PQN1PP1/R3R1K1 w - - 1 16",
   "orient": "w",
   "arrows": [
    [
     "d3",
     "f1"
    ]
   ],
   "hl": [
    "f1"
   ],
   "html": "<p>Scioglierla significa catturare. Chi cattura rinuncia di solito al controllo di una casa centrale, e in cambio apre una colonna, guadagna un tempo o libera una casa a un pezzo. Prima di catturare ci si chiede chi riprenderà e quali case si libereranno per ciascuno: una cattura prematura spesso regala una casa centrale o una colonna.</p><div class=\"callout\">Pedoni a contatto che possono catturarsi: mantenere la tensione è più difficile e spesso più utile che scioglierla.</div>"
  },
  {
   "kind": "Riconosci",
   "title": "Dove va il pezzo?",
   "type": "click",
   "orient": "w",
   "fen": "r1bqr1k1/1pp2pp1/pbnp1n1p/4p3/P2PP3/2PBBN1P/1P3PP1/RN1QR1K1 w - - 4 13",
   "answer": "d2",
   "casaVuota": true,
   "skill": "La tensione centrale",
   "html": "<p>Muove il Bianco. Tocca la casa in cui il maestro porta il pezzo, tenendo presente il tema: <b>la tensione centrale</b>.</p>",
   "ok": "Esatto: Cbd2.",
   "hint": "Pedoni a contatto che possono catturarsi: mantenere la tensione è più difficile e spesso più utile che scioglierla."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Prima mossa",
   "type": "play",
   "fen": "r1bqr1k1/bpp2pp1/p1np1n1p/4p3/P2PP3/2PBBN1P/1PQN1PP1/R3R1K1 b - - 7 14",
   "orient": "b",
   "line": [
    "e5d4"
   ],
   "alternative": [
    "f6h7"
   ],
   "skill": "La tensione centrale",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Rileggi il tema: la tensione centrale."
   ],
   "hintSq": "e5",
   "ok": "Esatto: exd4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Esercizio guidato",
   "title": "Seconda mossa",
   "type": "play",
   "fen": "r1bqr1k1/bpp2pp1/p2p1n1p/4n3/P2NP3/2PBB2P/1PQN1PP1/R3R1K1 w - - 1 16",
   "orient": "w",
   "line": [
    "d3f1"
   ],
   "alternative": [
    "d3e2",
    "c3c4"
   ],
   "skill": "La tensione centrale",
   "html": "<p>Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Guarda dove sono i pezzi meno attivi."
   ],
   "hintSq": "d3",
   "ok": "Esatto: Af1 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Attenzione",
   "title": "Non è una legge",
   "type": "theory",
   "fen": "r1b1r1k1/bpq2pp1/p4n1p/2pp4/P3PB2/1NP2N1P/1PQ2PP1/3RRBK1 b - - 0 20",
   "orient": "b",
   "arrows": [
    [
     "c7",
     "f4"
    ]
   ],
   "hl": [
    "f4"
   ],
   "html": "<p>Un principio strategico vale <b>finché la tattica non dice altro</b>. Prima di muovere controlla sempre scacchi, catture e minacce dell'avversario. Se la mossa «del tema» perde materiale o permette un colpo tattico, non è quella giusta.</p><p>Chiediti ogni volta: che cosa vuole fare l'avversario? Se hai dubbi, scegli la mossa che migliora il tuo pezzo peggiore senza peggiorare la struttura.</p>"
  },
  {
   "kind": "Esempio commentato",
   "title": "Dalla partita",
   "type": "replay",
   "start": "r1bqr1k1/bpp2pp1/p1np1n1p/4p3/P2PP3/2PBBN1P/1PQN1PP1/R3R1K1 b - - 7 14",
   "meta": "Tarrasch – Alekhine, 1925. Una partita che mostra bene il tema «La tensione centrale»: pedoni a contatto che possono catturarsi: mantenere la tensione è più difficile e spesso più utile che scioglierla.",
   "moves": [
    "exd4",
    "Nxd4",
    "Ne5",
    "Bf1",
    "d5",
    "Rad1",
    "c5",
    "N4b3"
   ],
   "note": {
    "4": "Una scelta tipica del tema «la tensione centrale»."
   },
   "segni": {},
   "html": "<p>Guarda come il tema compare in una partita vera.</p>"
  },
  {
   "kind": "Giocala tu",
   "title": "Gioca come il maestro",
   "type": "play",
   "fen": "r1b1r1k1/bpq2pp1/p4n1p/2pp4/P3PB2/1NP2N1P/1PQ2PP1/3RRBK1 b - - 0 20",
   "orient": "b",
   "line": [
    "c7f4"
   ],
   "skill": "La tensione centrale",
   "html": "<p>Muove il Nero. Qual è la mossa giusta? Pensa al tema della lezione.</p>",
   "hints": [
    "Pensa al tema e controlla le minacce."
   ],
   "hintSq": "c7",
   "ok": "Esatto: Dxf4 è la scelta della partita, e il motore la mette fra le migliori."
  },
  {
   "kind": "Verifica",
   "title": "Verifica finale",
   "type": "verify",
   "items": [
    {
     "type": "mc",
     "skill": "La tensione centrale",
     "q": "Quale frase descrive «La tensione centrale»?",
     "opts": [
      "Meno isole significano struttura migliore, ma spesso le isole sono il prezzo di un vantaggio altrove.",
      "Pedoni a contatto che possono catturarsi: mantenere la tensione è più difficile e spesso più utile che scioglierla.",
      "Una diagonale di pedoni che si difendono: si attacca dalla parte verso cui punta e si colpisce la base."
     ],
     "answer": 1,
     "ok": "Giusto.",
     "bad": "È «La tensione centrale»: pedoni a contatto che possono catturarsi: mantenere la tensione è più difficile e spesso più utile che scioglierla."
    },
    {
     "type": "play",
     "fen": "r3r1k1/bp3pp1/p4n1p/2pP1b2/P4q2/1NP2N1P/1PQ2PP1/3RRBK1 w - - 1 22",
     "orient": "w",
     "line": [
      "f1d3"
     ],
     "skill": "La tensione centrale",
     "q": "Muove il Bianco. Qual è la mossa giusta? Pensa al tema della lezione.",
     "ok": "Esatto: Ad3 è la scelta della partita, e il motore la mette fra le migliori.",
     "bad": "Pensa al tema e alle minacce."
    },
    {
     "type": "click",
     "orient": "w",
     "fen": "4r1k1/bp3pp1/p4n1p/2pP4/P7/1NPB1q1P/1PQ2P2/3R2K1 w - - 0 25",
     "answer": "f1",
     "casaVuota": true,
     "skill": "La tensione centrale",
     "q": "Muove il Bianco. Tocca la casa di arrivo della mossa giusta.",
     "ok": "Esatto: Af1.",
     "bad": "Rileggi il tema della lezione."
    },
    {
     "type": "mc",
     "skill": "La tensione centrale",
     "q": "A quale argomento corrisponde: «Pedoni a contatto che possono catturarsi: mantenere la tensione è più difficile e spesso più utile che scioglierla.»?",
     "opts": [
      "I complessi di colore",
      "La tensione centrale",
      "Le maggioranze di pedoni"
     ],
     "answer": 1,
     "ok": "Esatto.",
     "bad": "Corrisponde a «La tensione centrale»."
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
