/* Scacchiera condivisa: rendering, trascinamento, tocco, frecce, evidenziazioni. */
import {Z} from "./scala.js";
import {Chess} from "chess.js";
import {Sound} from "./sound.js";
import {pezzoUrl} from "./pezzi.js";
import {abbina,scarto,calmo,DURATA,CURVA,CURVA_VIA} from "./scivolo.js";
export const GLYPH={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
export const FILES='abcdefgh';
export function Board(el,opts){
  this.el=el;this.opts=opts||{};this.game=new Chess(this.opts.fen);this.orient=this.opts.orient||'w';
  this.sel=null;this.last=null;this.hl=[];this.arrows=[];this.interactive=false;this.flash=null;this.premoveColor=null;this.pre=null;this.onMove=null;this.onClick=null;
  this.render();
}
Board.prototype.setFen=function(f){this.game=new Chess(f);this.last=null;this.sel=null;this.pre=null;this._promo=null;this.render()};
/* Mossa anticipata: mentre tocca all'avversario si può scegliere in anticipo la propria mossa (premoveColor = il mio colore). */
/* il dito può scorrere la pagina sopra la scacchiera, tranne quando i pezzi si possono muovere */
Object.defineProperty(Board.prototype,'interactive',{configurable:true,get(){return !!this._int},set(v){this._int=!!v;if(!this._int&&this._promo){this._promo=null;const o=this.el&&this.el.querySelector&&this.el.querySelector('.promo');if(o)o.remove()}const b=this.el&&this.el.querySelector&&this.el.querySelector('.board');if(b)b.classList.toggle('jouable',this._int||(typeof this.inPre==='function'&&this.inPre()))}});
Board.prototype.inPre=function(){return !this.interactive&&!this.onClick&&!!this.premoveColor&&this.game.turn()!==this.premoveColor};
/* la posizione vista come se toccasse a me (senza presa al varco), per sapere dove posso pre-muovere */
Board.prototype.src=function(){
  if(!this.inPre())return this.game;
  const f=this.game.fen().split(' ');f[1]=this.premoveColor;f[3]='-';
  try{const g=new Chess(f.join(' '));if(g.fen())return g}catch(e){}
  return this.game;
};
Board.prototype.clearPre=function(){if(this.pre||this.sel){this.pre=null;this.sel=null;this.render()}};
/* Se la mossa anticipata è ancora legale la restituisce (es. «e7e5»), altrimenti null; in ogni caso la svuota. */
Board.prototype.takePre=function(){
  const p=this.pre;this.pre=null;if(!p)return null;
  const mv=this.game.moves({square:p[0],verbose:true}).find(m=>m.to===p[1]);
  return mv?p[0]+p[1]+(mv.promotion?'q':''):null;
};
Board.prototype.commit=function(from,to,mv){
  if(this.interactive){
    /* pedone in fondo: prima si sceglie il pezzo (Donna, Cavallo, Torre, Alfiere), poi la mossa parte */
    if(mv&&mv.promotion&&this.onMove){this._promo={from,to,color:mv.color};this.sel=null;this.render();return}
    if(this.onMove)this.onMove(from,to,mv);return}
  this.pre=[from,to];this.sel=null;this.render();
};
Board.prototype.squares=function(){const out=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const rank=this.orient==='w'?8-r:r+1;const file=this.orient==='w'?c:7-c;out.push(FILES[file]+rank)}return out};
Board.prototype.center=function(sq){const f=FILES.indexOf(sq[0]),r=+sq[1];const x=this.orient==='w'?f:7-f;const y=this.orient==='w'?8-r:r-1;return [x+.5,y+.5]};
Board.prototype.render=function(){
  const g=this.src(),self=this;let targets=[];const pm=this.inPre();
  if(this.sel&&(this.interactive||pm||this.opts.mostra)){targets=g.moves({square:this.sel,verbose:true}).map(m=>m.to)}
  let h=`<div class="board${(this.interactive||pm)?' jouable':''}" role="grid" aria-label="Scacchiera">`;
  const sqs=this.squares();
  const vista={};
  /* Re sotto scacco: la sua casa si accende di rosso (anche in modalità «riduci movimento») */
  let scacco=null;
  if(!pm&&typeof g.in_check==='function'&&g.in_check()){const t=g.turn();scacco=sqs.find(s=>{const q=g.get(s);return q&&q.type==='k'&&q.color===t})||null}
  sqs.forEach((sq,i)=>{
    const f=FILES.indexOf(sq[0]),r=+sq[1];const light=(f+r)%2===1;const p=g.get(sq);if(p)vista[sq]=p.color+p.type;
    const cls=['sq',light?'l':'d'];
    if(this.last&&(this.last[0]===sq||this.last[1]===sq))cls.push('last');
    if(this.hl.includes(sq))cls.push('hl');
    if(this.sel===sq)cls.push('sel');
    if(this.pre&&pm&&(this.pre[0]===sq||this.pre[1]===sq))cls.push('pre');
    if(targets.includes(sq)){cls.push('tgt');if(p)cls.push('cap')}
    if(this.flash&&this.flash[0]===sq)cls.push(this.flash[1]);
    if(scacco===sq)cls.push('scacco');
    const canAct=((this.interactive||pm)&&((p&&p.color===g.turn())||targets.includes(sq)))||this.onClick;
    if(canAct)cls.push('can');
    const row=Math.floor(i/8),col=i%8;
    let inner='';
    if(p)inner+=`<span class="pc ${p.color}${this.dragging&&this.dragging.sq===sq?' held':''}" style="background-image:url(&quot;${pezzoUrl(p.color,p.type)}&quot;)"></span>`;
    if(row===7)inner+=`<span class="coord f">${sq[0]}</span>`;
    if(col===0)inner+=`<span class="coord r">${sq[1]}</span>`;
    const label=p?`${sq}, ${p.color==='w'?'bianco':'nero'} ${({k:'Re',q:'Donna',r:'Torre',b:'Alfiere',n:'Cavallo',p:'pedone'})[p.type]}`:sq;
    h+=`<button class="${cls.join(' ')}" style="--x:${col};--y:${row}" data-sq="${sq}" aria-label="${label}" tabindex="${canAct?0:-1}">${inner}</button>`;
  });
  h+='</div>';
  /* coordinate fuori dalle case (Impostazioni › Aspetto): si vedono solo con «Fuori», il CSS decide */
  h+='<div class="coord-out" aria-hidden="true">'+[0,1,2,3,4,5,6,7].map(i=>`<span class="cf" style="--i:${i}">${FILES[this.orient==='w'?i:7-i]}</span><span class="cr" style="--i:${i}">${this.orient==='w'?8-i:i+1}</span>`).join('')+'</div>';
  if(this.arrows.length||(this.pre&&pm)){
    h+='<svg class="arrows" viewBox="0 0 8 8" aria-hidden="true"><defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3" markerHeight="3" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--arrow)"/></marker></defs>';
    (this.pre&&pm?this.arrows.concat([this.pre]):this.arrows).forEach(([a,b],i,all)=>{const pre=this.pre&&pm&&i===all.length-1;const[x1,y1]=this.center(a),[x2,y2]=this.center(b);const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy);const ex=x2-dx/len*.35,ey=y2-dy/len*.35;
      h+=`<line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" stroke="${pre?'var(--bad)':'var(--arrow)'}" stroke-width=".16" stroke-linecap="round" opacity=".85" ${pre?'stroke-dasharray=".3 .22" ':''}marker-end="url(#ah)"/>`});
    h+='</svg>';
  }
  this.el.innerHTML=h;
  /* i pezzi scivolano dalla posizione disegnata prima a questa (mosse, arrocco, prese, salti nella partita) */
  const prima=this._vista&&this._vista.el===this.el&&this._vista.orient===this.orient?this._vista.pos:null;
  this._vista={el:this.el,orient:this.orient,pos:vista};
  if(prima&&!this.dragging)scivola(this,prima,vista);
  this.el.querySelectorAll('.sq').forEach(b=>{b.addEventListener('click',()=>self.click(b.dataset.sq));b.addEventListener('pointerdown',e=>self.down(e,b.dataset.sq));
    /* toccare un proprio pezzo ferma subito lo scorrimento, già in questo stesso gesto */
    b.addEventListener('touchstart',e=>{if(self.mioPezzo(b.dataset.sq)){self.blocca();if(e.cancelable)e.preventDefault()}},{passive:false})});
  if(this.pre&&pm)this.el.addEventListener('contextmenu',e=>{e.preventDefault();self.clearPre()},{once:true});
  /* Tocco: finché non la usi, sulla scacchiera il dito in verticale fa scorrere la pagina (se la pagina scorre).
     Appena tocchi la scacchiera per giocare, smette di scorrere e ogni gesto è una mossa:
     per scorrere di nuovo si tocca fuori dalla scacchiera. */
  const gr=this.el.querySelector('.board'),sc=document.scrollingElement||document.documentElement;
  if(gr)requestAnimationFrame(()=>{gr.style.touchAction=self.inGioco||sc.scrollHeight<=window.innerHeight+8?'none':'pan-y'});
  if(this._promo&&this.interactive)this.mostraPromo();else{this._promo=null;if(this._promoEsc){removeEventListener('keydown',this._promoEsc);this._promoEsc=null}}
  if(this.opts.onRender)this.opts.onRender(this);
};
/* Scelta del pezzo per la promozione: i quattro pezzi compaiono in colonna sulla casa d'arrivo, verso il centro.
   Un tocco su un pezzo gioca la mossa; un tocco fuori (o Esc) la annulla e il pedone resta dov'era. */
const NOMI_PROMO={q:'Donna',n:'Cavallo',r:'Torre',b:'Alfiere'};
Board.prototype.mostraPromo=function(){
  const P=this._promo,self=this;if(!P)return;
  if(getComputedStyle(this.el).position==='static')this.el.style.position='relative';
  const [x,y]=this.center(P.to),giu=y<4;
  const ov=document.createElement('div');ov.className='promo';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Scegli il pezzo della promozione');
  ov.innerHTML=['q','n','r','b'].map((t,i)=>`<button type="button" class="promo-p ${P.color}" data-t="${t}" aria-label="${NOMI_PROMO[t]}" style="left:${(x-.5)*12.5}%;top:${((giu?y-.5+i:y-.5-i))*12.5}%;background-image:url(&quot;${pezzoUrl(P.color,t)}&quot;)"></button>`).join('');
  const chiudi=()=>{self._promo=null;self.render()};
  const esc=e=>{if(e.key==='Escape'){e.preventDefault();chiudi()}};
  if(this._promoEsc)removeEventListener('keydown',this._promoEsc);
  this._promoEsc=esc;addEventListener('keydown',esc);
  ov.addEventListener('pointerdown',e=>e.stopPropagation());
  ov.addEventListener('click',e=>{
    e.stopPropagation();
    const b=e.target.closest('[data-t]');if(!b){chiudi();return}
    const mv=self.game.moves({square:P.from,verbose:true}).find(m=>m.to===P.to&&m.promotion===b.dataset.t);
    self._promo=null;
    removeEventListener('keydown',esc);self._promoEsc=null;
    if(mv&&self.interactive&&self.onMove)self.onMove(P.from,P.to,mv);else self.render();
  });
  this.el.appendChild(ov);
};
/* mossa in formato UCI con la promozione scelta (e7e8n); senza lettera vale la Donna */
export const uciDi=mv=>mv.from+mv.to+(mv.promotion||'');
/* trascinamento: il pezzo resta "in mano" finché non si rilascia */
/* da qui in poi la scacchiera è «in gioco»: niente più scorrimento della pagina sopra di lei */
Board.prototype.mioPezzo=function(sq){if(!(this.interactive||this.inPre())||this.onClick)return false;const src=this.src(),p=src.get(sq);return !!p&&p.color===src.turn()};
Board.prototype.blocca=function(){if(this.inGioco)return;this.inGioco=true;const gr=this.el.querySelector('.board');if(gr)gr.style.touchAction='none'};
Board.prototype.down=function(e,sq){
  const pm=this.inPre();
  if(!(this.interactive||pm)||this.onClick||(e.button!==undefined&&e.button!==0))return;
  const src=this.src();const p=src.get(sq);
  if(!p||p.color!==src.turn()){if(pm&&this.pre){this.pre=null;this.sel=null;this.render()}return}
  if(pm&&this.pre){this.pre=null}
  e.preventDefault();this.blocca();
  const wasSel=this.sel===sq,self=this;
  const bd=this.el.querySelector('.board'),size=(bd||this.el).clientWidth/8;
  const ghost=document.createElement('div');ghost.className='ghost '+p.color;ghost.style.backgroundImage='url("'+pezzoUrl(p.color,p.type)+'")';
  ghost.style.width=ghost.style.height=(size*.98)+'px';
  const place=(x,y)=>{ghost.style.left=x/Z()+'px';ghost.style.top=y/Z()+'px'};
  place(e.clientX,e.clientY);document.body.appendChild(ghost);
  this.sel=sq;this.dragging={sq,moved:false,x0:e.clientX,y0:e.clientY};this.render();
  let over=null;
  const sqAt=(x,y)=>{const el=document.elementFromPoint(x,y);const s=el&&el.closest('.sq');return s&&self.el.contains(s)?s:null};
  const move=ev=>{const d=self.dragging;if(!d)return;if(Math.hypot(ev.clientX-d.x0,ev.clientY-d.y0)>4)d.moved=true;place(ev.clientX,ev.clientY);
    const s=sqAt(ev.clientX,ev.clientY);if(s!==over){if(over)over.classList.remove('over');over=s;if(s&&d.moved&&s.dataset.sq!==sq)s.classList.add('over')}};
  const up=ev=>{
    window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);
    ghost.remove();const d=self.dragging;self.dragging=null;
    self.suppress=true;setTimeout(()=>{self.suppress=false},0);
    /* pointercancel = il browser ha preso il gesto per scorrere la pagina: nessuna mossa, nessun pezzo lasciato in mano */
    if(ev.type==='pointercancel'){self.sel=null;self.render();return}
    if(self.interactive)self.blocca();
    const s=sqAt(ev.clientX,ev.clientY);const to=s&&s.dataset.sq;
    if(to&&to!==sq){const mv=self.src().moves({square:sq,verbose:true}).find(m=>m.to===to);
      if(mv){self.sel=null;self._mano=[sq,to,performance.now()];self.commit(sq,to,mv);return}
      self.render();return}
    if(!d.moved&&wasSel)self.sel=null;
    self.render();
  };
  window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
};
Board.prototype.click=function(sq){
  if(this.interactive)this.blocca();
  if(this.suppress)return;
  if(this.onClick){this.onClick(sq);return}
  const pm=this.inPre();
  if(!this.interactive&&!pm)return;
  const g=this.src(),p=g.get(sq);
  if(this.sel){
    const mv=g.moves({square:this.sel,verbose:true}).find(m=>m.to===sq);
    if(mv){const from=this.sel;this.sel=null;this.commit(from,sq,mv);return}
  }
  if(pm&&this.pre)this.pre=null;   // un tocco altrove annulla la mossa anticipata
  this.sel=(p&&p.color===g.turn()&&this.sel!==sq)?sq:null;this.render();
};
Board.prototype.play=function(uci){const m=this.game.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci[4]||'q'});if(m){this.last=[m.from,m.to];if(this.suppress)this._mano=[m.from,m.to,performance.now()];Sound.play(m.captured?'capture':'move')}this.render();return m};
Board.prototype.flashSq=function(sq,cls){this.flash=[sq,cls];this.render();setTimeout(()=>{this.flash=null;this.render()},600)};


/* Il pezzo mosso scivola dalla casa di partenza (non dopo un trascinamento: lì è già in mano).
   Il pezzo preso resta un attimo sotto e svanisce mentre l'altro arriva. Regole comuni in core/scivolo.js. */
function scivola(b,prima,dopo){
  if(calmo())return;
  const ab=abbina(prima,dopo);if(!ab)return;
  const el=b.el,casa=s=>el.querySelector(`.sq[data-sq="${s}"]`);
  /* mossa appena trascinata a mano: il pezzo è già arrivato */
  const m=b._mano&&performance.now()-b._mano[2]<1500?b._mano:null;b._mano=null;
  let lunga=0;
  const mosse=ab.mosse.map(([da,a])=>{const[dx,dy]=scarto(da,a,b.orient);const l=Math.hypot(dx,dy);if(!(m&&m[0]===da&&m[1]===a))lunga=Math.max(lunga,l);return[da,a,dx,dy,m&&m[0]===da&&m[1]===a]});
  const dur=DURATA(lunga);
  ab.via.forEach(s=>{const q=casa(s);if(!q)return;
    const v=document.createElement('span');v.className='pc preso';v.style.backgroundImage=`url("${pezzoUrl(prima[s][0],prima[s][1])}")`;
    const pc=q.querySelector('.pc:not(.preso)');if(pc)q.insertBefore(v,pc);else q.prepend(v);
    v.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(.9)'}],{duration:dur,easing:CURVA_VIA,fill:'forwards'}).onfinish=()=>v.remove()});
  ab.nuovi.forEach(s=>{const pc=casa(s)?.querySelector('.pc');if(pc&&pc.animate)pc.animate([{opacity:0,transform:'scale(.85)'},{opacity:1,transform:'none'}],{duration:dur,easing:CURVA_VIA})});
  mosse.forEach(([da,a,dx,dy,mano])=>{if(mano)return;const q=casa(a),pc=q&&q.querySelector('.pc:not(.preso)');if(!pc||!pc.animate)return;
    q.style.zIndex=3;
    /* a metà strada il pezzo si alza appena (un po' più grande), poi si posa */
    const an=pc.animate([{transform:`translate(${dx*100}%,${dy*100}%)`},{offset:.5,transform:`translate(${dx*50}%,${dy*50}%) scale(1.07)`},{transform:'none'}],{duration:dur,easing:CURVA});
    an.onfinish=an.oncancel=()=>{q.style.zIndex=''}});
}
