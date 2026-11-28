/* Menu a comparsa e scelte a tendina, uguali in tutta l'app.
   menu(): un pulsante «Altro» che apre un elenco di azioni.
   scelta(): sceglie una voce da un elenco (con una riga di spiegazione per voce) e lancia l'evento "change". */
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function menu(etichetta, voci, cls = "") {
  return `<div class="mnu ${cls}"><button type="button" class="btn mnu-b" aria-haspopup="true" aria-expanded="false">${etichetta}<i class="mnu-c" aria-hidden="true"></i></button><div class="mnu-l" role="menu">${voci}</div></div>`;
}

/* voci: [{v, nome, d?, gruppo?}] */
export function scelta(id, voci, corrente) {
  let gruppo = null, out = "";
  for (const x of voci) {
    if (x.gruppo && x.gruppo !== gruppo) { gruppo = x.gruppo; out += `<div class="mnu-g">${esc(gruppo)}</div>`; }
    out += `<button type="button" role="menuitemradio" class="mnu-o${x.v === corrente ? " on" : ""}" data-v="${esc(x.v)}"><b>${esc(x.nome)}</b>${x.d ? `<small>${esc(x.d)}</small>` : ""}</button>`;
  }
  const cur = voci.find((x) => x.v === corrente) || voci[0];
  return `<div class="mnu sel" id="${id}" data-v="${esc(cur.v)}"><button type="button" class="mnu-b" aria-haspopup="listbox" aria-expanded="false"><span class="mnu-t">${esc(cur.nome)}</span><i class="mnu-c" aria-hidden="true"></i></button><div class="mnu-l" role="menu">${out}</div></div>`;
}

/* Cambia da codice la voce scelta (senza far scattare «change»). */
export function impostaScelta(m, v) {
  const o = [...m.querySelectorAll(".mnu-o")].find((x) => x.dataset.v === v);
  if (!o) return;
  m.dataset.v = v;
  m.querySelector(".mnu-t").textContent = o.querySelector("b").textContent;
  m.querySelectorAll(".mnu-o").forEach((x) => x.classList.toggle("on", x === o));
}

const chiudi = (salvo) => document.querySelectorAll(".mnu.open").forEach((m) => { if (m !== salvo) { m.classList.remove("open"); m.querySelector(".mnu-b")?.setAttribute("aria-expanded", "false"); } });

export function initMenu() {
  document.addEventListener("click", (e) => {
    const m = e.target.closest(".mnu");
    chiudi(m);
    if (!m) return;
    const b = e.target.closest(".mnu-b");
    if (b && m.contains(b)) {
      const ap = m.classList.toggle("open"); b.setAttribute("aria-expanded", String(ap));
      if (m.dataset.auto === undefined) m.dataset.auto = m.classList.contains("up") ? "0" : "1";
      if (ap && m.dataset.auto === "1") { /* se sotto non c'è posto, si apre verso l'alto */
        m.classList.remove("up");
        const l = m.querySelector(".mnu-l"), r = m.getBoundingClientRect(), h = Math.min(l.scrollHeight, innerHeight * 0.6, 420) + 12;
        if (innerHeight - r.bottom < h && r.top > innerHeight - r.bottom) m.classList.add("up");
      }
      return;
    }
    const o = e.target.closest(".mnu-o");
    if (o && m.classList.contains("sel")) {
      m.dataset.v = o.dataset.v;
      m.querySelector(".mnu-t").textContent = o.querySelector("b").textContent;
      m.querySelectorAll(".mnu-o").forEach((x) => x.classList.toggle("on", x === o));
      m.dispatchEvent(new Event("change", { bubbles: true }));
    }
    if (e.target.closest(".mnu-l button, .mnu-l a")) chiudi(null);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") chiudi(null); });
}
