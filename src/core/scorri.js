/* Porta in vista un elemento scorrendo SOLO i contenitori che hanno una propria barra (lista mosse, colonna su PC),
   mai la pagina: sul telefono premere → o ⇥ non deve far scendere lo schermo. */
export function scorriDentro(el, { inline = false } = {}) {
  if (!el) return;
  const radice = document.scrollingElement || document.documentElement;
  for (let c = el.parentElement; c && c !== radice && c !== document.body; c = c.parentElement) {
    const s = getComputedStyle(c);
    const v = /auto|scroll/.test(s.overflowY) && c.scrollHeight > c.clientHeight + 1;
    const o = inline && /auto|scroll/.test(s.overflowX) && c.scrollWidth > c.clientWidth + 1;
    if (!v && !o) continue;
    const a = el.getBoundingClientRect(), b = c.getBoundingClientRect();
    if (v) { if (a.top < b.top) c.scrollTop += a.top - b.top - 4; else if (a.bottom > b.bottom) c.scrollTop += a.bottom - b.bottom + 4; }
    if (o) c.scrollLeft += (a.left + a.width / 2) - (b.left + b.width / 2);
    return;
  }
}
