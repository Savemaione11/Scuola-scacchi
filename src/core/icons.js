/* Icone 3D (Microsoft Fluent Emoji, licenza MIT: vedi src/assets/icons/LICENSE-fluentui-emoji.txt).
   Si usano poche e solo dove aiutano a orientarsi: menu, titoli delle aree, serie di giorni, traguardi. */
import home from "../assets/icons/home.png";
import scuola from "../assets/icons/scuola.png";
import allenamento from "../assets/icons/allenamento.png";
import aperture from "../assets/icons/aperture.png";
import gioca from "../assets/icons/gioca.png";
import biblioteca from "../assets/icons/biblioteca.png";
import profilo from "../assets/icons/profilo.png";
import fuoco from "../assets/icons/fuoco.png";
import trofeo from "../assets/icons/trofeo.png";
import puzzle from "../assets/icons/puzzle.png";

export const ICONE_3D={home,scuola,allenamento,aperture,gioca,biblioteca,profilo,fuoco,trofeo,puzzle,partite:trofeo};
/** Tag <img> decorativo (alt vuoto: il testo accanto dice già cosa è). */
export const img3d=(nome,cls="i3d")=>`<img class="${cls}" src="${ICONE_3D[nome]}" alt="" width="64" height="64" decoding="async">`;

/** Lente di ricerca disegnata (al posto dell'emoji 🔎): prende il colore del testo. */
export const LENTE=`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`;

/** Set di icone a linea (20px, tratto 1.5) per la navigazione: prendono il colore del testo. */
const L=d=>`<svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
/* Le parti che si muovono al passaggio del mouse hanno una classe propria (animazioni in styles/moto-icone.css). */
export const ICONE_LINEA={
  home:L('<circle cx="12" cy="12" r="8.5"/><path class="mi-min" d="M12 12V7"/><path class="mi-ore" d="M12 12l3 2"/>'),
  /* due spade incrociate (disegno «swords» di Lucide, licenza ISC), una per gruppo così si possono muovere */
  gioca:L('<g class="mi-sp1"><path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/></g><g class="mi-sp2"><path d="M14.5 6.5 18 3h3v3l-3.5 3.5M5 14l4 4M7 17l-3 3M3 19l2 2"/></g>'),
  revisione:L('<path d="M4 4v16h16"/><path class="mi-lin" pathLength="1" d="m7 15 3.5-4 3 2.5L19 7"/><path class="mi-punta" d="M15.5 7H19v3.5"/>'),
  scuola:L('<g class="mi-cap"><path d="M3 7.5 12 4l9 3.5-9 3.5z"/><path d="M7 10v5c0 1.2 2.2 2.5 5 2.5s5-1.3 5-2.5v-5"/><path class="mi-nap" d="M21 8v5"/></g>'),
  allenamento:L('<circle class="mi-ro" cx="12" cy="12" r="8.5"/><circle class="mi-ri" cx="12" cy="12" r="4.5"/><circle class="mi-rc" cx="12" cy="12" r=".8"/>'),
  biblioteca:L('<path class="mi-l1" d="M5 4v16"/><path class="mi-l2" d="M9.5 4v16"/><path class="mi-l3" d="M14 6l4.5-1.5 2.5 14.5-4.5 1.5z"/>'),
  puzzle:L('<path class="mi-pz" d="M9 4h4v3a1.5 1.5 0 1 0 3 0V4h4v5h-3a1.5 1.5 0 1 0 0 3h3v8H4v-5h3a1.5 1.5 0 1 0 0-3H4V4z"/>'),
  impostazioni:L('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  profilo:L('<circle class="mi-testa" cx="12" cy="8.5" r="3.5"/><path d="M5 20c.6-3.6 3.4-5.5 7-5.5s6.4 1.9 7 5.5"/>')
};
export const icoLinea=n=>`<span class="ni">${ICONE_LINEA[n]||""}</span>`;

/** Lucchetto a linea per lezioni e capitoli ancora chiusi. */
export const LUCCHETTO=`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Bloccato"><rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;
