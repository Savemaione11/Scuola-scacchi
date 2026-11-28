import {SEZIONI,trovaSezione} from "./sezioni.js";
import {esc} from "./schede.js";

const LINGUE={it:"Italiano",en:"Inglese",fr:"Francese",es:"Spagnolo",de:"Tedesco"};
const TIPI={manuale:"Manuale",lezione:"Lezione",esercizi:"Esercizi",didattica:"Didattica",problemi:"Problemi",trattato:"Trattato",storia:"Storia",repertorio:"Repertorio",partite:"Partite",tornei:"Tornei",finali:"Finali",strategia:"Strategia",regole:"Regolamento"};
const normalizza=s=>String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const linkFonte=f=>`<a href="#biblioteca/fonte/${encodeURIComponent(f.id)}">${esc(f.titolo)}</a>`;
const linkArgomento=a=>`<a href="#biblioteca/a/${encodeURIComponent(a.id)}">${esc(a.titolo)}</a>`;
const meta=f=>[f.autore,TIPI[f.tipo],LINGUE[f.lingua],f.pagine&&`${f.pagine} pagine PDF`].filter(Boolean).map(esc).join(" · ");

export function percorso(D,s){
  const p=D.percorsi[s.id];if(!p)return "";
  const lezioni=p.argomenti.map(id=>D.per[id]).filter(Boolean);
  const fonti=p.fonti.map(id=>D.fontiPerId[id]).filter(Boolean);
  return `<section class="bk-percorso" aria-label="Percorso di lettura">
    <h2>${esc(p.titolo)}</h2><p>${esc(p.guida)}</p>
    <ol>${lezioni.map(a=>`<li>${linkArgomento(a)}</li>`).join("")}</ol>
    <h3>Letture del percorso</h3>
    <ul>${fonti.map(f=>`<li>${linkFonte(f)}</li>`).join("")}</ul>
    <a class="btn" href="#biblioteca/fonti/${s.id}">Tutte le fonti di questa sezione</a>
  </section>`;
}

export function lettureArgomento(D,a,s){
  const letture=(D.letture[a.id]||[]).map(r=>({...r,f:D.fontiPerId[r.fonte]})).filter(r=>r.f);
  const p=D.percorsi[s.id];
  if(!letture.length&&!p)return "";
  return `<section class="bk-percorso" aria-label="Letture e fonti">
    <h2>Letture e fonti</h2>
    ${letture.length?`<ul class="bk-rimandi">${letture.map(({f,riferimento,nota})=>`<li>${linkFonte(f)}<small>${[f.autore,riferimento].filter(Boolean).map(esc).join(" · ")}</small>${nota?`<p>${esc(nota)}</p>`:""}</li>`).join("")}</ul>`:""}
    ${p?`<a href="#biblioteca/s/${s.id}">Percorso di lettura · ${esc(s.nome)}</a>`:""}
  </section>`;
}

export function vistaCatalogo(el,D,sezione){
  const opzioni=(items,current)=>items.map(([id,nome])=>`<option value="${esc(id)}"${id===current?" selected":""}>${esc(nome)}</option>`).join("");
  el.innerHTML=`<header class="bk-hero"><h1>Catalogo delle fonti</h1></header>
    <form class="bk-filtra" aria-label="Filtra le fonti">
      <label class="bk-search"><span aria-hidden="true">🔎</span><input type="search" name="cerca" aria-label="Cerca titolo o autore" placeholder="Cerca un titolo o un autore" autocomplete="off"></label>
      <div class="bk-filtra-opzioni">
       <label>Sezione<select name="sezione"><option value="">Tutte</option>${opzioni(SEZIONI.map(s=>[s.id,s.nome]),sezione)}</select></label>
       <label>Lingua<select name="lingua"><option value="">Tutte</option>${opzioni(Object.entries(LINGUE))}</select></label>
       <label>Tipo di fonte<select name="tipo"><option value="">Tutti</option>${opzioni(Object.entries(TIPI))}</select></label>
      </div>
    </form>
    <p class="muted" role="status"></p><ul class="bk-fonti"></ul>`;
  const form=el.querySelector("form"),lista=el.querySelector(".bk-fonti"),stato=el.querySelector("[role=status]");
  const dati=D.fonti.map(f=>({f,indice:normalizza([f.titolo,f.autore,f.nota].join(" "))})).sort((a,b)=>a.f.titolo.localeCompare(b.f.titolo,"it",{numeric:true}));
  const disegna=()=>{
    const v=new FormData(form), parole=normalizza(v.get("cerca")).trim().split(/\s+/).filter(Boolean);
    const area=v.get("sezione"),lingua=v.get("lingua"),tipo=v.get("tipo");
    const visibili=dati.filter(({f,indice})=>(!area||f.sezioni.includes(area))&&(!lingua||f.lingua===lingua)&&(!tipo||f.tipo===tipo)&&parole.every(t=>indice.includes(t)));
    stato.textContent=visibili.length===1?"1 fonte":`${visibili.length} fonti`;
    lista.innerHTML=visibili.map(({f})=>`<li>${linkFonte(f)}<small>${meta(f)}</small><p>${esc(f.nota)}</p></li>`).join("");
  };
  form.addEventListener("submit",e=>e.preventDefault());
  form.addEventListener("input",disegna);
  disegna();
}

export function vistaFonte(el,D,f){
  const voci=Object.entries(D.letture).flatMap(([id,r])=>{
    const a=D.per[id],letture=r.filter(x=>x.fonte===f.id);
    return a&&letture.length?[{a,letture}]:[];
  }).sort((x,y)=>x.a.titolo.localeCompare(y.a.titolo,"it"));
  const correlate=(f.argomentiCorrelati||[]).map(id=>D.per[id]).filter(Boolean);
  const sezioni=f.sezioni.map(trovaSezione).filter(Boolean);
  el.innerHTML=`<nav class="bk-crumb"><a href="#biblioteca/fonti">Catalogo delle fonti</a></nav>
    <header class="bk-hero"><h1>${esc(f.titolo)}</h1><p class="muted">${meta(f)}</p><p>${esc(f.nota)}</p></header>
    ${voci.length||correlate.length?`<section class="bk-percorso"><h2>Da leggere nella Biblioteca</h2>
      <ul class="bk-rimandi">${voci.map(({a,letture})=>`<li>${linkArgomento(a)}${letture.map(r=>`<small>${esc(r.riferimento)}</small>${r.nota?`<p>${esc(r.nota)}</p>`:""}`).join("")}</li>`).join("")}
      ${correlate.map(a=>`<li>${linkArgomento(a)}</li>`).join("")}</ul>
      </section>`:""}
    <section class="bk-percorso"><h2>Percorsi collegati</h2><ul>${sezioni.map(s=>`<li><a href="#biblioteca/s/${s.id}">${esc(s.nome)}</a></li>`).join("")}</ul></section>`;
}
