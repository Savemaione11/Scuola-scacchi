/* Posizioni da cui iniziare una partita in «Gioca»: finali da saper giocare, aperture studiate, una FEN qualsiasi.
   I finali elementari sono controllati con Stockfish 16 (profondità 26); durante il gioco giudica la tablebase.
   I finali teorici dell'Allenamento si riusano da finali-dati.js, senza copiarli. */
import { Chess } from "chess.js";
import { FINALI as FINALI_ALLENAMENTO } from "../allenamento/finali-dati.js";
import { pezzoUrl } from "../../core/pezzi.js";

const BASE = import.meta.env?.BASE_URL ?? "/";

/* esito: per chi ha la mossa. */
const ELEMENTARI = [
  { id: "re-donna", titolo: "Re e Donna contro Re", fen: "8/8/8/4k3/8/8/8/3QK3 w - - 0 1", d: "Dai matto: Donna a un salto di Cavallo dal Re nemico, poi arriva il Re." },
  { id: "due-torri", titolo: "Matto con le due Torri", fen: "8/8/8/4k3/8/8/8/R3K2R w - - 0 1", d: "Le Torri spingono il Re verso il bordo a scala, una traversa alla volta." },
  { id: "re-torre", titolo: "Re e Torre contro Re", fen: "8/8/8/4k3/8/8/8/R3K3 w - - 0 1", d: "Si stringe la gabbia con la Torre e si usa il Re per l'opposizione." },
  { id: "pedone-vinci", titolo: "Re e pedone: porta il pedone a Donna", fen: "4k3/8/8/8/8/4K3/4P3/8 w - - 0 1", d: "Il Re davanti al pedone: conquista le case chiave e poi spingi." },
  { id: "pedone-difendi", titolo: "Re e pedone: difendi la patta", fen: "8/8/4k3/8/8/4K3/4P3/8 b - - 0 1", d: "Col Nero: prendi l'opposizione e non lasciarla più." },
  { id: "lucena", titolo: "Torre e pedone: costruisci il ponte", fen: "1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1", d: "Taglia il Re nero, porta la Torre in quarta e ripara il tuo Re dagli scacchi." },
  { id: "philidor", titolo: "Torre e pedone: la difesa sulla terza", fen: "4k3/r7/8/4PK2/8/8/8/1R6 b - - 0 1", d: "Col Nero: Torre sulla sesta traversa finché il pedone non avanza, poi scacchi da dietro." },
];

const lato = (fen) => fen.split(" ")[1];

/** Elenco dei finali per la scelta in Gioca: [{v, nome, d, gruppo, fen, colore}]. */
export function finaliDaGiocare() {
  return [
    ...ELEMENTARI.map((f) => ({ v: "el:" + f.id, nome: f.titolo, d: f.d, gruppo: "Finali da saper vincere", fen: f.fen, colore: lato(f.fen) })),
    ...FINALI_ALLENAMENTO.map((f) => ({ v: "al:" + f.id, nome: f.titolo, d: f.breve, gruppo: f.gruppo, fen: f.fen, colore: lato(f.fen) })),
  ];
}

/* Aperture: le schede di Allenamento › Aperture, giocate fino alla fine della linea principale. */
let schede = null;
export async function apertureDaGiocare() {
  if (!schede) schede = fetch(BASE + "dati/aperture/schede.json").then((r) => r.json()).catch((e) => { schede = null; throw e; });
  const sc = await schede;
  return sc.schede.map((s) => {
    const g = new Chess();
    for (const m of s.m.split(" ")) if (!g.move(m, { sloppy: true })) break;
    return { v: "ap:" + s.id, nome: s.t, d: s.slogan || s.per || "", gruppo: sc.categorie[s.cat] || "Aperture", fen: g.fen(), colore: null };
  });
}

/** Controlla una FEN scritta a mano. Restituisce { fen } oppure { errore }. */
export function controllaFen(testo) {
  const t = String(testo || "").trim().replace(/\s+/g, " ");
  if (!t) return { errore: "Incolla una FEN." };
  const parti = t.split(" ");
  const completa = parti.length >= 6 ? t : [parti[0], parti[1] || "w", parti[2] || "-", parti[3] || "-", parti[4] || "0", parti[5] || "1"].join(" ");
  const g = new Chess();
  const v = g.validate_fen(completa);
  if (!v.valid) return { errore: "Questa FEN non è valida: controlla di averla copiata tutta." };
  if (!g.load(completa)) return { errore: "Non riesco a caricare questa posizione." };
  const re = (c) => g.board().flat().filter((p) => p && p.type === "k" && p.color === c).length;
  if (re("w") !== 1 || re("b") !== 1) return { errore: "Servono esattamente un Re bianco e un Re nero." };
  const altro = completa.split(" ")[1] === "w" ? "b" : "w";
  const prova = new Chess(completa.replace(/ [wb] /, ` ${altro} `));
  if (prova.in_check()) return { errore: "Il Re di chi non muove è sotto scacco: posizione impossibile." };
  if (g.game_over()) return { errore: "In questa posizione la partita è già finita." };
  return { fen: completa };
}

/** Mini scacchiera solo da guardare. */
export function miniScacchiera(fen, orient = "w") {
  let h = "";
  try {
    const g = new Chess(fen);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const rank = orient === "w" ? 8 - r : r + 1, file = orient === "w" ? c : 7 - c;
      const sq = "abcdefgh"[file] + rank, p = g.get(sq), scura = (file + rank) % 2 === 1;
      h += `<i class="${scura ? "d" : "l"}"${p ? ` style="background-image:url(&quot;${pezzoUrl(p.color, p.type)}&quot;)"` : ""}></i>`;
    }
  } catch { return ""; }
  return `<span class="g-mini" aria-hidden="true">${h}</span>`;
}

/** Numero di pezzi sulla scacchiera (Re compresi). */
export const contaPezzi = (fen) => fen.split(" ")[0].replace(/[^a-zA-Z]/g, "").length;
