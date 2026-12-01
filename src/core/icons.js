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
