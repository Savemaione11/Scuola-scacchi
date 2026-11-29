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
