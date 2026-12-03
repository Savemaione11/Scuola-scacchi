/* Ritratti dei bot di Gioca, disegnati qui (nessuna immagine esterna): un personaggio per avversario.
   Principianti = ragazzi; Maia = cinque giocatrici di circolo, una per livello; Stockfish = pesci, sempre più minacciosi.
   Tutti in un quadrato 32×32 con fondo tenue, così stanno bene sia nel riquadro del giocatore sia piccoli nei menu. */
const INK = "#2a2420";
const occhi = (r = 1.1, y = 15.6) => `<circle cx="13.2" cy="${y}" r="${r}" fill="${INK}"/><circle cx="18.8" cy="${y}" r="${r}" fill="${INK}"/>`;
const sorriso = (q = 1.6) => `<path d="M13.8 19.2q2.2 ${q} 4.4 0" fill="none" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>`;
const busto = (c) => `<path d="M4.5 32c1-6.2 5.6-8.6 11.5-8.6s10.5 2.4 11.5 8.6z" fill="${c}"/>`;
const testa = (pelle) => `<rect x="14" y="20" width="4" height="4" fill="${pelle}"/><circle cx="16" cy="15" r="7.5" fill="${pelle}"/>`;
const fondo = (c) => `<rect width="32" height="32" rx="7" fill="${c}"/>`;
const svg = (dentro) => `<svg class="av-bot" viewBox="0 0 32 32" aria-hidden="true">${dentro}</svg>`;

function pesce(corpo, pinna, extra = "", fondoC = "#d8ecf6", bocca = "") {
  return fondo(fondoC)
    + `<path d="M22.5 17l7-5.6v11.2z" fill="${pinna}" stroke="${INK}" stroke-width="1" stroke-linejoin="round"/>`
    + `<ellipse cx="14.5" cy="17" rx="10" ry="7" fill="${corpo}" stroke="${INK}" stroke-width="1"/>`
    + `<path d="M13 10.6q3-3.4 6.6-1.4l-1.6 2.6z" fill="${pinna}" stroke="${INK}" stroke-width="1" stroke-linejoin="round"/>`
    + `<path d="M17.5 13.5q1.6 3.5 0 7" fill="none" stroke="${INK}" stroke-width=".9" opacity=".5"/>`
    + `<circle cx="9.6" cy="15.2" r="2.2" fill="#fff" stroke="${INK}" stroke-width=".8"/><circle cx="9.2" cy="15.3" r="1.1" fill="${INK}"/>`
    + (bocca || `<path d="M5.2 19.2q1.8 1 3.4 0" fill="none" stroke="${INK}" stroke-width="1" stroke-linecap="round"/>`)
    + extra;
}

const P = {
  // Tito pasticcione: bambino col cappellino a elica
  "deb-400": () => fondo("#dcefd2") + busto("#6aa84f") + testa("#f2c9a0")
    + `<path d="M8.4 13.4a7.6 7.6 0 0 1 15.2 0z" fill="#e8574a"/><rect x="7.4" y="12.6" width="10" height="1.8" rx=".9" fill="#c9443a"/>`
    + `<rect x="15.4" y="3.6" width="1.2" height="2.6" fill="${INK}"/><path d="M11.5 3.6h9" stroke="#f2c230" stroke-width="1.8" stroke-linecap="round"/>`
    + occhi(1.35, 16.2) + sorriso(2),
  // Leo goloso: occhiali tondi e lentiggini
  "deb-600": () => fondo("#d6ecec") + busto("#4aa3a0") + testa("#e8b98f")
    + `<path d="M8.5 14c0-5 3.4-7.6 7.5-7.6s7.5 2.6 7.5 7.6c-1.6-2.6-4-3.6-7.5-3.6s-5.9 1-7.5 3.6z" fill="#6b4a2f"/>`
    + occhi(.9) + `<circle cx="13.2" cy="15.6" r="2.3" fill="none" stroke="${INK}" stroke-width="1"/><circle cx="18.8" cy="15.6" r="2.3" fill="none" stroke="${INK}" stroke-width="1"/><path d="M15.5 15.4h1" stroke="${INK}" stroke-width="1"/>`
    + `<g fill="#b9774f"><circle cx="11.6" cy="18.6" r=".45"/><circle cx="12.8" cy="19.2" r=".45"/><circle cx="20.4" cy="18.6" r=".45"/><circle cx="19.2" cy="19.2" r=".45"/></g>` + sorriso(1.2),
  // Nico frettoloso: berretto di lana con pon pon e sciarpa
  "deb-800": () => fondo("#dbe5f6") + busto("#4f8fd8") + testa("#f0c4a0")
    + `<path d="M8.4 13.6a7.6 7.6 0 0 1 15.2 0z" fill="#2f5fa8"/><rect x="8" y="12.4" width="16" height="2.4" rx="1.2" fill="#24508f"/><circle cx="16" cy="5.8" r="1.9" fill="#f3f1ea"/>`
    + occhi() + sorriso(1.4) + `<path d="M10.5 23.2q5.5 2.6 11 0v2.4q-5.5 2.4-11 0z" fill="#e8a33a"/><rect x="18" y="24.5" width="2.6" height="5" rx="1" fill="#e8a33a"/>`,
  // Ale distratto: cuffie e capelli ricci
  "deb-1000": () => fondo("#d9def4") + busto("#3f5fb0") + testa("#c98f63")
    + `<g fill="#2a2420"><circle cx="10.6" cy="10.6" r="2.6"/><circle cx="14" cy="8.4" r="2.8"/><circle cx="18" cy="8.4" r="2.8"/><circle cx="21.4" cy="10.6" r="2.6"/></g>`
    + `<path d="M7.8 15.5a8.2 8.2 0 0 1 16.4 0" fill="none" stroke="${INK}" stroke-width="1.6"/><rect x="6.4" y="13.8" width="3" height="5" rx="1.4" fill="#e8574a"/><rect x="22.6" y="13.8" width="3" height="5" rx="1.4" fill="#e8574a"/>`
    + occhi() + sorriso(1.4),
  // Maia 1100: coda di cavallo e fascia verde
  "maia-1100": () => fondo("#e6dcf6") + `<ellipse cx="24.4" cy="17.5" rx="2.6" ry="5" fill="#a0522d"/>` + busto("#8a6ad6") + testa("#f2c9a0")
    + `<path d="M8.4 14.5c0-5.2 3.4-8 7.6-8s7.6 2.8 7.6 8c-2-3-4.6-4.4-7.6-4.4s-5.6 1.4-7.6 4.4z" fill="#a0522d"/><path d="M9 11.6q7-4.4 14 0" fill="none" stroke="#4caf6a" stroke-width="1.6"/>`
    + occhi() + sorriso(),
  // Maia 1300: caschetto e orecchini
  "maia-1300": () => fondo("#e6dcf6") + `<path d="M7.6 21V14a8.4 8.4 0 0 1 16.8 0v7z" fill="#2e2420"/>` + busto("#7a5bc6") + testa("#e8b98f")
    + `<path d="M8.4 14.4c1.8-4 4.4-5.8 7.6-5.8 1.6 2.6 4.6 4.2 7.6 4.6v-.4c0-4.6-3.4-7.6-7.6-7.6s-7.6 3-7.6 7.6z" fill="#2e2420"/>`
    + `<circle cx="8.6" cy="19" r="1" fill="#f2c230"/><circle cx="23.4" cy="19" r="1" fill="#f2c230"/>` + occhi() + sorriso(1.2),
  // Maia 1500: chignon e occhiali rettangolari
  "maia-1500": () => fondo("#e6dcf6") + busto("#6c4fb4") + `<circle cx="16" cy="6.2" r="3.2" fill="#d4a24c"/>` + testa("#f0c4a0")
    + `<path d="M8.4 14c0-4.8 3.4-7.4 7.6-7.4s7.6 2.6 7.6 7.4c-2.2-2.4-4.8-3.4-7.6-3.4s-5.4 1-7.6 3.4z" fill="#d4a24c"/>`
    + occhi(.9) + `<rect x="10.8" y="14.2" width="4.6" height="3" rx=".8" fill="none" stroke="${INK}" stroke-width="1"/><rect x="16.6" y="14.2" width="4.6" height="3" rx=".8" fill="none" stroke="${INK}" stroke-width="1"/>` + sorriso(1),
  // Maia 1700: capelli lunghi e basco rosso
  "maia-1700": () => fondo("#e6dcf6") + `<path d="M7.8 25V15a8.2 8.2 0 0 1 16.4 0v10z" fill="#6b3a2a"/>` + busto("#5c3fa0") + testa("#c98f63")
    + `<path d="M8.4 15c.6-4.8 3.6-7.4 7.6-7.4s7 2.6 7.6 7.4c-2-2-3.8-4-7.6-4.2-3.8.2-5.6 2.2-7.6 4.2z" fill="#6b3a2a"/>`
    + `<ellipse cx="14.6" cy="7.6" rx="7.2" ry="2.8" fill="#c9483f" transform="rotate(-12 14.6 7.6)"/><circle cx="12" cy="5.2" r=".9" fill="#c9483f"/>`
    + occhi() + `<rect x="14" y="19" width="4" height="1.3" rx=".65" fill="${INK}"/>`,
  // Maia 1900: tocco da laureata
  "maia-1900": () => fondo("#e6dcf6") + busto("#4b3290") + testa("#f2c9a0")
    + `<path d="M8.4 15c0-4 2-6.4 7.6-6.4s7.6 2.4 7.6 6.4c-1.4-1.6-2.6-3-7.6-3s-6.2 1.4-7.6 3z" fill="#3a2a22"/>`
    + `<rect x="10" y="8" width="12" height="2.4" fill="${INK}"/><path d="M16 2.6l9 3.6-9 3.6-9-3.6z" fill="${INK}"/><path d="M23.6 6v5.4" stroke="#f2c230" stroke-width="1"/><circle cx="23.6" cy="11.8" r=".9" fill="#f2c230"/>`
    + occhi() + `<rect x="14" y="19" width="4" height="1.3" rx=".65" fill="${INK}"/>`,
  // Stockfish: pesce azzurro
  "sf-2200": () => pesce("#3f8fc9", "#2f6fa3"),
  // Stockfish incoronato: pesce rosso con la corona
  "sf-2800": () => pesce("#e8893a", "#c96a24", `<path d="M9 9.2l1.2-4 2.4 2.4L15 4l1.6 3.6 2.6-2.2.6 4z" fill="#f2c230" stroke="${INK}" stroke-width=".9" stroke-linejoin="round"/>`, "#f6e8d2"),
  // Stockfish spietato: squalo con i denti e lo sguardo cattivo
  "sf-max": () => pesce("#b8322a", "#8c2620", `<path d="M7 12.4l5 1.6" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/>`, "#f6dad6",
    `<path d="M4.8 18.6h6.4" stroke="${INK}" stroke-width="1"/><path d="M5.2 18.6l.8 1.6.8-1.6.8 1.6.8-1.6.8 1.6.8-1.6.8 1.6.8-1.6" fill="#fff" stroke="${INK}" stroke-width=".6" stroke-linejoin="round"/>`),
};

export function ritratto(id) {
  const f = P[id] || (String(id).startsWith("maia") ? P["maia-1500"] : String(id).startsWith("sf") ? P["sf-2200"] : P["deb-800"]);
  return svg(f());
}
