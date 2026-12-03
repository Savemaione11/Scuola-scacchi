/* Menu a comparsa e scelte a tendina, uguali in tutta l'app.
   menu(): un pulsante «Altro» che apre un elenco di azioni.
   scelta(): sceglie una voce da un elenco (con una riga di spiegazione per voce) e lancia l'evento "change". */
import {Z} from "./scala.js";
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* aria: nome del tasto quando l'etichetta è solo un'icona */
export function menu(etichetta, voci, cls = "", aria = "") {
  return `<div class="mnu ${cls}"><button type="button" class="btn mnu-b" aria-haspopup="true" aria-expanded="false"${aria ? ` aria-label="${esc(aria)}" title="${esc(aria)}"` : ""}>${etichetta}<i class="mnu-c" aria-hidden="true"></i></button><div class="mnu-l" role="menu">${voci}</div></div>`;
}

/* voci: [{v, nome, d?, gruppo?, ico?}]; ico = piccola immagine (SVG già pronto) davanti al nome, alta quanto il testo */
export function scelta(id, voci, corrente) {
  let gruppo = null, out = "";
  for (const x of voci) {
    if (x.gruppo && x.gruppo !== gruppo) { gruppo = x.gruppo; out += `<div class="mnu-g">${esc(gruppo)}</div>`; }
    out += `<button type="button" role="menuitemradio" class="mnu-o${x.v === corrente ? " on" : ""}" data-v="${esc(x.v)}"><b>${x.ico ? `<i class="mnu-ico" aria-hidden="true">${x.ico}</i>` : ""}${esc(x.nome)}</b>${x.d ? `<small>${esc(x.d)}</small>` : ""}</button>`;
  }
  const cur = voci.find((x) => x.v === corrente) || voci[0];
  return `<div class="mnu sel" id="${id}" data-v="${esc(cur.v)}"><button type="button" class="mnu-b" aria-haspopup="listbox" aria-expanded="false"><span class="mnu-t">${cur.ico ? `<i class="mnu-ico" aria-hidden="true">${cur.ico}</i>` : ""}${esc(cur.nome)}</span><i class="mnu-c" aria-hidden="true"></i></button><div class="mnu-l" role="menu">${out}</div></div>`;
}

/* Cambia da codice la voce scelta (senza far scattare «change»). */
export function impostaScelta(m, v) {
  const o = [...m.querySelectorAll(".mnu-o")].find((x) => x.dataset.v === v);
  if (!o) return;
  m.dataset.v = v;
  m.querySelector(".mnu-t").innerHTML = o.querySelector("b").innerHTML;
  m.querySelectorAll(".mnu-o").forEach((x) => x.classList.toggle("on", x === o));
}

/* L'elenco si posiziona rispetto alla finestra (position: fixed), così non resta tagliato né coperto
   dai riquadri con scorrimento: si apre sotto il pulsante, o sopra se sotto non c'è posto. */
function azzera(m) { const l = m.querySelector(".mnu-l"); if (l) l.removeAttribute("style"); m.classList.remove("up"); }
function posiziona(m) {
  const l = m.querySelector(".mnu-l"), b = m.querySelector(".mnu-b");
  if (!l || !b) return;
  const z = Z(), q = b.getBoundingClientRect(), r = {left:q.left/z,right:q.right/z,top:q.top/z,bottom:q.bottom/z,width:q.width/z}, sel = m.classList.contains("sel");
  const fondo = (document.getElementById("bottomnav")?.offsetHeight || 0) + 8;
  l.style.cssText = `position:fixed;right:auto;bottom:auto;top:0;left:0;max-height:none;min-width:${r.width}px;${sel ? `width:${r.width}px;max-width:none;` : ""}`;
  const w = l.offsetWidth, h = l.scrollHeight + 2;
  const iw = innerWidth / z, ih = innerHeight / z;
  const sotto = ih - fondo - r.bottom - 8, sopra = r.top - 8;
  const su = h > sotto && sopra > sotto;
  const max = Math.max(120, Math.min(ih * 0.7, su ? sopra : sotto));
  const hh = Math.min(h, max);
  const x = Math.max(8, Math.min(m.classList.contains("dx") ? r.right - w : r.left, iw - w - 8));
  l.style.maxHeight = max + "px";
  l.style.left = x + "px";
  l.style.top = (su ? Math.max(8, r.top - 6 - hh) : r.bottom + 6) + "px";
  m.classList.toggle("up", su);
}

const chiudi = (salvo) => document.querySelectorAll(".mnu.open").forEach((m) => { if (m !== salvo) { azzera(m); m.classList.remove("open"); m.querySelector(".mnu-b")?.setAttribute("aria-expanded", "false"); } });

export function initMenu() {
  document.addEventListener("click", (e) => {
    const m = e.target.closest(".mnu");
    chiudi(m);
    if (!m) return;
    const b = e.target.closest(".mnu-b");
    if (b && m.contains(b)) {
      const ap = m.classList.toggle("open"); b.setAttribute("aria-expanded", String(ap));
      if (ap) posiziona(m); else azzera(m);
      return;
    }
    const o = e.target.closest(".mnu-o");
    if (o && m.classList.contains("sel")) {
      m.dataset.v = o.dataset.v;
      m.querySelector(".mnu-t").innerHTML = o.querySelector("b").innerHTML;
      m.querySelectorAll(".mnu-o").forEach((x) => x.classList.toggle("on", x === o));
      m.dispatchEvent(new Event("change", { bubbles: true }));
    }
    // gli interruttori (role=switch) lasciano il menu aperto: se ne possono cambiare diversi di fila
    if (e.target.closest(".mnu-l button:not([role=switch]), .mnu-l a")) chiudi(null);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") chiudi(null); });
  /* un tocco fuori chiude il menu anche dove il «click» non arriva (la scacchiera blocca il click dopo il tocco) */
  document.addEventListener("pointerdown", (e) => { if (!e.target.closest?.(".mnu")) chiudi(null); }, true);
  /* con l'elenco fisso, se la pagina scorre o cambia misura l'elenco segue il pulsante */
  const segui = (e) => { if (e.target.closest?.(".mnu-l")) return; document.querySelectorAll(".mnu.open").forEach(posiziona); };
  addEventListener("scroll", segui, true);
  addEventListener("resize", segui);
}
