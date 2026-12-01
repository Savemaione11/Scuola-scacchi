/* Il logo di Chesso: un pedone che è anche un water (Chesso / cesso), disegnato come le figurine dei diagrammi.
   Tela 45x45 come i pezzi. VARIANTI tiene le tre proposte; SCELTA è quella in uso. */
export const VARIANTI={
  A:'<g fill="#fff" stroke="#000" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="M14.5 39.5h16c1.5 0 2.5-1 2.5-2.5h-21c0 1.5 1 2.5 2.5 2.5z"/><path d="M12 37h21c-2.5-3.5-4.5-7.5-4.5-12.5h-12C16.5 29.5 14.5 33.5 12 37z"/><ellipse cx="22.5" cy="24" rx="9" ry="2.6"/><ellipse cx="22.5" cy="13" rx="7.2" ry="8.2"/><ellipse cx="22.5" cy="13" rx="4.2" ry="5.2"/></g>',
  B:'<g fill="#fff" stroke="#000" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="M11 39.5h23v-3H11z"/><path d="M14.5 36.5h16c-1.5-2.5-2.5-5-3-8h-10c-.5 3-1.5 5.5-3 8z"/><path d="M11.5 22.5h22c0 3.5-3 6-7.5 6h-7c-4.5 0-7.5-2.5-7.5-6z"/><path d="M11 22.5h23"/><circle cx="22.5" cy="11.5" r="6.5"/><path d="M19 18.5h7v4h-7z"/><path d="M27 9.5h2.5" stroke-width="2.2"/></g>',
  C:'<g fill="#fff" stroke="#000" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path d="M12.5 39.5h20v-3h-20z"/><path d="M15.5 36.5h14c-1-3-1.5-6-1.5-9h-11c0 3-.5 6-1.5 9z"/><path d="M9 21.5h20c0 4-3 6.5-7 6.5h-6c-4 0-7-2.5-7-6.5z"/><path d="M8.5 21.5h21"/><path d="M27 21.5V8.5c0-1 .8-1.8 1.8-1.8h5.4c1 0 1.8.8 1.8 1.8v13z"/><path d="M31.5 10.5h2" stroke-width="2"/><circle cx="17.5" cy="12.5" r="5"/><path d="M15 17.5h5v4h-5z"/></g>'
};
export const SCELTA="A";
export const logoSvg=(cls="logo",v=SCELTA)=>`<svg class="${cls}" viewBox="0 0 45 45" aria-hidden="true">${VARIANTI[v]}</svg>`;
export const logoUrl=(v=SCELTA)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45">${VARIANTI[v]}</svg>`);
