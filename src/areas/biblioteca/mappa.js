/* Mappa concettuale a nodi (cerchi), come una mappa mentale.
   - Vista generale: al centro «Scacchi», intorno le categorie. Toccando una categoria si apre la sua mappa.
   - Vista di una categoria: la categoria al centro e i suoi argomenti in anelli, dall'anello interno (livelli bassi)
     all'esterno (livelli alti), con le frecce «prima → dopo». Toccando un argomento si vedono da cosa parte e dove porta;
     toccandolo di nuovo si apre la pagina di studio.
   Si sposta trascinando e si ingrandisce con la rotella, con due dita o con i pulsanti. */
import {SEZIONI,trovaSezione} from "./sezioni.js";
import {nomeLivello} from "../../core/livelli.js";
import {studiato} from "./dati.js";

const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const IT=(a,b)=>a.titolo.localeCompare(b.titolo,"it");

/* A capo per le etichette dentro il disegno (massimo 3 righe). */
function righe(testo,n){
  const out=[];let r="";
  for(const w of String(testo).split(" ")){
    if(r&&(r+" "+w).length>n){out.push(r);r=w}else r=r?r+" "+w:w;
  }
  if(r)out.push(r);
  if(out.length>3){out.length=3;out[2]=out[2].replace(/\s*\S*$/,"")+"…"}
  return out;
}
const testoSvg=(x,y,t,n,cl,dy=13.5)=>`<text class="${cl}" x="${x}" y="${y}" text-anchor="middle">${righe(t,n).map((l,i)=>`<tspan x="${x}" dy="${i?dy:0}">${esc(l)}</tspan>`).join("")}</text>`;

/* Calcola la posizione dei nodi della vista di una categoria. */
function anelli(D,s){
  const A=D.A.filter(a=>a.sez===s.id),liv=[...new Set(A.map(a=>a.livello))].sort((a,b)=>a-b);
  const pos={},guide=[];let prev=60;
  liv.forEach((l,i)=>{
    const g=A.filter(a=>a.livello===l).sort(IT),n=g.length;
    const r=Math.max(prev+(i?112:105),n*130/(2*Math.PI));prev=r;
    guide.push({l,r});
    const off=-Math.PI/2+(n>1?Math.PI/n:Math.PI);
    g.forEach((a,j)=>{const t=off+j*2*Math.PI/n;pos[a.id]={x:Math.cos(t)*r,y:Math.sin(t)*r}});
  });
  return {A,pos,guide};
}

export function disegnaMappa(box,D,{sezione=null,incorporata=false}={}){
  const s=sezione;
  box.innerHTML=`<div class="bk-cm"><svg class="bk-cmsvg" role="group" aria-label="${s?"Mappa di "+esc(s.nome):"Mappa dello scibile"}"><defs>
      <marker id="fr-pre" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c-azzurro)"/></marker>
      <marker id="fr-post" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--c-oro)"/></marker>
      <marker id="fr-n" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--muted)"/></marker></defs>
     <g class="bk-cmg"></g></svg>
    <div class="bk-cmbar">${!s||incorporata?"":`<a class="btn bk-cmback" href="#biblioteca/mappa">← Tutte le categorie</a>`}
     <span class="bk-cmzoom"><button type="button" data-z="in" aria-label="Ingrandisci">+</button><button type="button" data-z="out" aria-label="Riduci">−</button><button type="button" data-z="fit" aria-label="Adatta alla vista">⤢</button></span></div>
    <p class="bk-cmhint">${s?"Tocca un argomento per vedere i collegamenti, toccalo ancora per aprirlo.":"Tocca una categoria per aprirne la mappa."} Trascina per spostarti, pizzica o usa + e − per ingrandire.</p></div>
   <div class="bk-minfo" hidden></div>
   <p class="bk-leg">${s?`<span><i class="pre"></i>parte da</span><span><i class="post"></i>porta a</span><span><i class="ok"></i>studiato</span>`:`<span><i class="post"></i>un argomento di una categoria prepara l'altra</span>`}</p>`;
  const svg=box.querySelector(".bk-cmsvg"),g=box.querySelector(".bk-cmg"),info=box.querySelector(".bk-minfo"),cm=box.querySelector(".bk-cm");

  /* ---------- Contenuto ---------- */
  let sel=null,edges=[];
  if(!s){
    const N=SEZIONI.length,R=Math.max(380,N*160/(2*Math.PI)),P={};
    SEZIONI.forEach((x,i)=>{const t=-Math.PI/2+i*2*Math.PI/N;P[x.id]={x:Math.cos(t)*R,y:Math.sin(t)*R}});
    const cnt={};D.A.forEach(a=>a.prerequisiti.forEach(p=>{const b=D.per[p];if(b&&b.sez!==a.sez){const k=b.sez+">"+a.sez;cnt[k]=(cnt[k]||0)+1}}));
    let h=`<g class="bk-cmraggi">${SEZIONI.map(x=>`<line x1="0" y1="0" x2="${P[x.id].x}" y2="${P[x.id].y}"/>`).join("")}</g><g class="bk-cmcross">`;
    for(const [k,n] of Object.entries(cnt)){const [a,b]=k.split(">"),A=P[a],B=P[b];
      h+=`<path d="M${A.x} ${A.y}Q${(A.x+B.x)*.2} ${(A.y+B.y)*.2} ${B.x} ${B.y}" style="stroke-width:${Math.min(1+n/2,4.5)}" marker-end="url(#fr-n)"/>`}
    h+=`</g><g class="bk-cmhub"><circle r="58"/><text class="e" y="-6" text-anchor="middle">♞</text><text class="t" y="22" text-anchor="middle">Scacchi</text></g>`;
    for(const x of SEZIONI){const p=P[x.id],n=D.A.filter(a=>a.sez===x.id),f=n.filter(a=>studiato(a.id)).length;
      h+=`<g class="bk-cmsec" data-sec="${x.id}" tabindex="0" role="link" aria-label="${esc(x.nome)}, ${n.length} argomenti" transform="translate(${p.x} ${p.y})" style="--sc:var(--c-${x.c})">
        <circle class="bg" r="46"/>${f?`<circle class="pr" r="52" pathLength="100" stroke-dasharray="${Math.round(f/n.length*100)} 100"/>`:""}
        <text class="e" y="10" text-anchor="middle">${x.emoji}</text>${testoSvg(0,68,x.nome,16,"l",15)}<text class="n" y="${68+15*righe(x.nome,16).length+3}" text-anchor="middle">${n.length} argomenti</text></g>`}
    g.innerHTML=h;
  }else{
    const {A,pos,guide}=anelli(D,s);
    let h=`<g class="bk-cmguide">${guide.map(o=>`<circle r="${o.r}"/>`).join("")}</g><g class="bk-cmguidet">${guide.map(o=>`<text y="${-o.r+4}" text-anchor="middle">${esc(nomeLivello(o.l))}</text>`).join("")}</g><g class="bk-cmedges">`;
    for(const a of A)for(const p of a.prerequisiti){if(!pos[p])continue;
      const u=pos[p],v=pos[a.id],dx=v.x-u.x,dy=v.y-u.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,
        x1=u.x+ux*31,y1=u.y+uy*31,x2=v.x-ux*34,y2=v.y-uy*34,
        cx=(x1+x2)/2-uy*d*.12,cy=(y1+y2)/2+ux*d*.12;
      edges.push({a:p,b:a.id});
      h+=`<path data-a="${p}" data-b="${a.id}" d="M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}" marker-end="url(#fr-n)"/>`}
    h+=`</g><g class="bk-cmsel" style="--sc:var(--c-${s.c})"><circle class="bg" r="54"/><text class="e" y="12" text-anchor="middle">${s.emoji}</text></g>`;
    h+=`<g style="--sc:var(--c-${s.c})">`;
    for(const a of A){const p=pos[a.id],ok=studiato(a.id);
      h+=`<g class="bk-cmn${ok?" done":""}" data-id="${a.id}" tabindex="0" role="button" aria-label="${esc(a.titolo)}" transform="translate(${p.x} ${p.y})"><circle r="28"/><text class="e" y="8" text-anchor="middle">${ok?"✓":s.emoji}</text>${testoSvg(0,47,a.titolo,15,"l",15)}</g>`}
    g.innerHTML=h+"</g>";
  }

  /* ---------- Selezione ---------- */
  const scegli=id=>{
    sel=id;const a=id&&D.per[id];
    svg.classList.toggle("focus",!!a);
    g.querySelectorAll(".bk-cmn").forEach(n=>{const x=n.dataset.id;
      n.classList.toggle("sel",x===id);n.classList.toggle("pre",!!a&&a.prerequisiti.includes(x));n.classList.toggle("post",!!a&&a.dopo.includes(x))});
    g.querySelectorAll(".bk-cmedges path").forEach(p=>{
      const pre=!!a&&p.dataset.b===id,post=!!a&&p.dataset.a===id;
      p.classList.toggle("pre",pre);p.classList.toggle("post",post);
      p.setAttribute("marker-end",pre?"url(#fr-pre)":post?"url(#fr-post)":"url(#fr-n)")});
    if(a){const fuori=[...a.prerequisiti,...a.dopo].map(x=>D.per[x]).filter(x=>x&&x.sez!==a.sez);
      info.hidden=false;
      info.innerHTML=`<div><b>${esc(a.titolo)}</b><p>${esc(a.descrizione)}</p>${fuori.length?`<p class="muted">Collegato anche a: ${fuori.map(x=>`<a href="#biblioteca/a/${x.id}">${esc(x.titolo)}</a>`).join(", ")}</p>`:""}</div><a class="btn pri" href="#biblioteca/a/${a.id}">Apri</a>`}
    else info.hidden=true;
  };

  /* ---------- Spostamento e zoom ---------- */
  const T={x:0,y:0,k:1};let animato=true;
  const applica=()=>{g.style.transform=`translate(${T.x}px,${T.y}px) scale(${T.k})`};
  const adatta=()=>{
    const W=svg.clientWidth||600,H=svg.clientHeight||500,b=g.getBBox();if(!b.width)return;
    const k=Math.max(Math.min(W/(b.width+90),H/(b.height+90),1.5),s&&W<600?.5:0);
    T.k=k;T.x=W/2-(b.x+b.width/2)*k;T.y=H/2-(b.y+b.height/2)*k;applica();
  };
  const zoom=(f,cx,cy)=>{
    const W=svg.clientWidth,H=svg.clientHeight;cx=cx??W/2;cy=cy??H/2;
    const k=Math.min(3,Math.max(.25,T.k*f)),r=k/T.k;
    T.x=cx-(cx-T.x)*r;T.y=cy-(cy-T.y)*r;T.k=k;applica();
  };
  const ptr=new Map();let mosso=false,d0=0,k0=1;
  const rel=e=>{const r=svg.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
  const giu=e=>{ptr.set(e.pointerId,rel(e));mosso=false;animato=false;g.classList.add("nt");
    if(ptr.size===2){const [a,b]=[...ptr.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);k0=T.k}};
  const muovi=e=>{
    if(!ptr.has(e.pointerId))return;
    const prima=ptr.get(e.pointerId),adesso=rel(e);
    if(ptr.size===1){const dx=adesso[0]-prima[0],dy=adesso[1]-prima[1];
      if(mosso||Math.hypot(dx,dy)>3){if(!mosso)svg.setPointerCapture?.(e.pointerId);mosso=true;T.x+=dx;T.y+=dy;applica()}}
    else if(ptr.size===2){
      ptr.set(e.pointerId,adesso);const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);
      if(d0>0){mosso=true;zoom(Math.min(3,Math.max(.25,k0*d/d0))/T.k,(a[0]+b[0])/2,(a[1]+b[1])/2)}
    }
    ptr.set(e.pointerId,adesso);
  };
  const su=e=>{ptr.delete(e.pointerId);if(!ptr.size){g.classList.remove("nt");setTimeout(()=>{mosso=false},0)}};
  svg.addEventListener("pointerdown",giu);svg.addEventListener("pointermove",muovi);
  svg.addEventListener("pointerup",su);svg.addEventListener("pointercancel",su);
  svg.addEventListener("wheel",e=>{e.preventDefault();const [x,y]=rel(e);zoom(e.deltaY<0?1.15:1/1.15,x,y)},{passive:false});
  cm.querySelector(".bk-cmzoom").addEventListener("click",e=>{const z=e.target.closest("[data-z]")?.dataset.z;
    if(z==="in")zoom(1.3);else if(z==="out")zoom(1/1.3);else if(z==="fit")adatta()});

  /* ---------- Tocchi ---------- */
  const apriSez=n=>{location.hash="#biblioteca/mappa/"+n.dataset.sec};
  svg.addEventListener("click",e=>{
    if(mosso)return;
    const sec=e.target.closest(".bk-cmsec");if(sec){apriSez(sec);return}
    const n=e.target.closest(".bk-cmn");
    if(!n){if(s)scegli(null);return}
    if(sel===n.dataset.id){location.hash="#biblioteca/a/"+sel;return}
    scegli(n.dataset.id);
  });
  svg.addEventListener("keydown",e=>{if(e.key!=="Enter"&&e.key!==" ")return;
    const sec=e.target.closest?.(".bk-cmsec"),n=e.target.closest?.(".bk-cmn");
    if(sec){e.preventDefault();apriSez(sec)}else if(n){e.preventDefault();if(sel===n.dataset.id)location.hash="#biblioteca/a/"+sel;else scegli(n.dataset.id)}});

  requestAnimationFrame(()=>{adatta()});
  const ro=new ResizeObserver(()=>{if(!ptr.size&&!sel)adatta()});ro.observe(svg);
  return ()=>ro.disconnect();
}
