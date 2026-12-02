/* Scacchiera condivisa: rendering, trascinamento, tocco, frecce, evidenziazioni. */
import {Chess} from "chess.js";
import {Sound} from "./sound.js";
import {pezzoUrl} from "./pezzi.js";
export const GLYPH={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
export const FILES='abcdefgh';
export function Board(el,opts){
  this.el=el;this.opts=opts||{};this.game=new Chess(this.opts.fen);this.orient=this.opts.orient||'w';
  this.sel=null;this.last=null;this.hl=[];this.arrows=[];this.interactive=false;this.flash=null;this.premoveColor=null;this.pre=null;this.onMove=null;this.onClick=null;
  this.render();
}
Board.prototype.setFen=function(f){this.game=new Chess(f);this.last=null;this.sel=null;this.pre=null;this.render()};
/* Mossa anticipata: mentre tocca all'avversario si può scegliere in anticipo la propria mossa (premoveColor = il mio colore). */
/* il dito può scorrere la pagina sopra la scacchiera, tranne quando i pezzi si possono muovere */
Object.defineProperty(Board.prototype,'interactive',{configurable:true,get(){return !!this._int},set(v){this._int=!!v;const b=this.el&&this.el.querySelector&&this.el.querySelector('.board');if(b)b.classList.toggle('jouable',this._int||(typeof this.inPre==='function'&&this.inPre()))}});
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
  if(this.interactive){if(this.onMove)this.onMove(from,to,mv);return}
  this.pre=[from,to];this.sel=null;this.render();
};
Board.prototype.squares=function(){const out=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const rank=this.orient==='w'?8-r:r+1;const file=this.orient==='w'?c:7-c;out.push(FILES[file]+rank)}return out};
Board.prototype.center=function(sq){const f=FILES.indexOf(sq[0]),r=+sq[1];const x=this.orient==='w'?f:7-f;const y=this.orient==='w'?8-r:r-1;return [x+.5,y+.5]};
Board.prototype.render=function(){
  const g=this.src(),self=this;let targets=[];const pm=this.inPre();
  if(this.sel&&(this.interactive||pm||this.opts.mostra)){targets=g.moves({square:this.sel,verbose:true}).map(m=>m.to)}
  let h=`<div class="board${(this.interactive||pm)?' jouable':''}" role="grid" aria-label="Scacchiera">`;
  const sqs=this.squares();
  /* Re sotto scacco: la sua casa si accende di rosso (anche in modalità «riduci movimento») */
  let scacco=null;
  if(!pm&&typeof g.in_check==='function'&&g.in_check()){const t=g.turn();scacco=sqs.find(s=>{const q=g.get(s);return q&&q.type==='k'&&q.color===t})||null}
  sqs.forEach((sq,i)=>{
    const f=FILES.indexOf(sq[0]),r=+sq[1];const light=(f+r)%2===1;const p=g.get(sq);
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
  /* coordinate fuori dalle case (Profilo › Impostazioni › Scacchiera e pezzi): si vedono solo con «Fuori», il CSS decide */
  h+='<div class="coord-out" aria-hidden="true">'+[0,1,2,3,4,5,6,7].map(i=>`<span class="cf" style="--i:${i}">${FILES[this.orient==='w'?i:7-i]}</span><span class="cr" style="--i:${i}">${this.orient==='w'?8-i:i+1}</span>`).join('')+'</div>';
  if(this.arrows.length||(this.pre&&pm)){
    h+='<svg class="arrows" viewBox="0 0 8 8" aria-hidden="true"><defs><marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3" markerHeight="3" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--arrow)"/></marker></defs>';
    (this.pre&&pm?this.arrows.concat([this.pre]):this.arrows).forEach(([a,b],i,all)=>{const pre=this.pre&&pm&&i===all.length-1;const[x1,y1]=this.center(a),[x2,y2]=this.center(b);const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy);const ex=x2-dx/len*.35,ey=y2-dy/len*.35;
      h+=`<line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" stroke="${pre?'var(--bad)':'var(--arrow)'}" stroke-width=".16" stroke-linecap="round" opacity=".85" ${pre?'stroke-dasharray=".3 .22" ':''}marker-end="url(#ah)"/>`});
    h+='</svg>';
  }
  this.el.innerHTML=h;
  if(this.anim){scivola(this.el,this.anim,this.orient);this.anim=null}
  this.el.querySelectorAll('.sq').forEach(b=>{b.addEventListener('click',()=>self.click(b.dataset.sq));b.addEventListener('pointerdown',e=>self.down(e,b.dataset.sq));
    /* toccare un proprio pezzo ferma subito lo scorrimento, già in questo stesso gesto */
    b.addEventListener('touchstart',e=>{if(self.mioPezzo(b.dataset.sq)){self.blocca();if(e.cancelable)e.preventDefault()}},{passive:false})});
  if(this.pre&&pm)this.el.addEventListener('contextmenu',e=>{e.preventDefault();self.clearPre()},{once:true});
  /* Tocco: finché non la usi, sulla scacchiera il dito in verticale fa scorrere la pagina (se la pagina scorre).
     Appena tocchi la scacchiera per giocare, smette di scorrere e ogni gesto è una mossa:
     per scorrere di nuovo si tocca fuori dalla scacchiera. */
  const gr=this.el.querySelector('.board'),sc=document.scrollingElement||document.documentElement;
  if(gr)requestAnimationFrame(()=>{gr.style.touchAction=self.inGioco||sc.scrollHeight<=window.innerHeight+8?'none':'pan-y'});
  if(this.opts.onRender)this.opts.onRender(this);
};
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
  const place=(x,y)=>{ghost.style.left=x+'px';ghost.style.top=y+'px'};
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
      if(mv){self.sel=null;self.commit(sq,to,mv);return}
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
Board.prototype.play=function(uci){const m=this.game.move({from:uci.slice(0,2),to:uci.slice(2,4),promotion:'q'});if(m){this.last=[m.from,m.to];const pz=m.captured&&m.flags.indexOf('e')<0;this.anim=this.suppress?(pz?[m.from,m.to,(m.color==='w'?'b':'w')+m.captured,true]:null):[m.from,m.to,pz?(m.color==='w'?'b':'w')+m.captured:null];Sound.play(m.captured?'capture':'move')}this.render();return m};
Board.prototype.flashSq=function(sq,cls){this.flash=[sq,cls];this.render();setTimeout(()=>{this.flash=null;this.render()},600)};


/* Il pezzo mosso scivola dalla casa di partenza (non dopo un trascinamento: lì è già in mano).
   Il pezzo preso resta un attimo sotto e svanisce mentre l'altro arriva. */
const calmo=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function scivola(el,[from,to,preso,soloPresa],orient){
  if(calmo())return;
  const sq=el.querySelector(`.sq[data-sq="${to}"]`),pc=sq&&sq.querySelector('.pc');
  if(!pc||!pc.animate)return;
  const s=orient==='w'?1:-1;
  const dx=(FILES.indexOf(from[0])-FILES.indexOf(to[0]))*s,dy=(+to[1]-+from[1])*s;
  const dur=soloPresa?180:Math.min(260,150+Math.hypot(dx,dy)*18);
  if(preso){
    const v=document.createElement('span');v.className='pc preso';v.style.backgroundImage=`url("${pezzoUrl(preso[0],preso[1])}")`;
    sq.insertBefore(v,pc);
    v.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(.9)'}],{duration:dur,easing:'cubic-bezier(.23,1,.32,1)',fill:'forwards'}).onfinish=()=>v.remove();
  }
  if(soloPresa)return;
  sq.style.zIndex=3;
  const a=pc.animate([{transform:`translate(${dx*100}%,${dy*100}%)`},{transform:'none'}],{duration:dur,easing:'cubic-bezier(.25,.8,.35,1)'});
  a.onfinish=a.oncancel=()=>{sq.style.zIndex=''};
}
