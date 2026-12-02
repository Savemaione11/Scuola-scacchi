/* Pezzi Staunton in 3D, modellati qui (torniti al tornio virtuale + Cavallo estruso),
   resi con luci e materiali fisici e salvati come immagini per la scacchiera.
   Si usa da strumenti/pezzi3d/rendi.mjs (apre questa pagina con il server di Vite). */
import * as THREE from "three";
import {RoomEnvironment} from "three/examples/jsm/environments/RoomEnvironment.js";
import {Brush,Evaluator,SUBTRACTION,ADDITION} from "three-bvh-csg";

const LATO=256;
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(1);renderer.setSize(LATO,LATO);
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.NeutralToneMapping;renderer.toneMappingExposure=.95;
renderer.shadowMap.enabled=false;
document.body.appendChild(renderer.domElement);
const pmrem=new THREE.PMREMGenerator(renderer);
const ambiente=pmrem.fromScene(new RoomEnvironment(),.04).texture;

/* ---------- forme ---------- */
const V=(x,y)=>new THREE.Vector2(x,y);
const arco=(cx,cy,r,a0,a1,n=12)=>Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return V(cx+Math.cos(a)*r,cy+Math.sin(a)*r)});
const liscia=(pts,n=6)=>new THREE.SplineCurve(pts).getPoints(pts.length*n);
/* base comune: zoccolo con due anelli */
function base(r){
  return [V(0,0),V(r,0),V(r,.03),...arco(r-.012,.042,.014,-20,80,5),V(r-.02,.058),...arco(r-.03,.072,.016,-80,90,6),V(r*.86,.095),V(r*.78,.11)];
}
function tornio(pts,seg=96){
  const g=new THREE.LatheGeometry(pts.map(p=>V(Math.max(0,p.x),p.y)),seg);g.computeVertexNormals();return g;
}
function pedone(){
  return tornio([...base(.29),...liscia([V(.2,.12),V(.15,.16),V(.12,.22),V(.105,.29)]),V(.16,.30),...arco(.16,.315,.015,-90,90,6),V(.14,.33),V(.09,.34),V(.075,.355),...arco(0,.45,.11,-48,90,18)]);
}
function torre(){
  const g=tornio([...base(.32),...liscia([V(.22,.12),V(.2,.17),V(.185,.3),V(.185,.42),V(.2,.48)]),V(.25,.51),V(.26,.525),V(.26,.66),V(.2,.66),V(.2,.6),V(0,.6)]);
  let b=new Brush(g);const ev=new Evaluator();
  for(let i=0;i<4;i++){const t=new Brush(new THREE.BoxGeometry(.07,.08,.7));t.position.y=.64;t.rotation.y=i*Math.PI/4+Math.PI/8;t.updateMatrixWorld();b=ev.evaluate(b,t,SUBTRACTION)}
  return b.geometry;
}
function alfiere(){
  const mitra=[];for(let i=0;i<=20;i++){const t=i/20;const y=.5+t*.25;const r=.145*Math.sin(Math.PI*Math.pow(t,.8))*(t<.15?1:1)+(t<.05?.05*(1-t/.05):0);mitra.push(V(Math.max(r,t>.97?.02:.01),y))}
  const g=tornio([...base(.31),...liscia([V(.2,.12),V(.15,.17),V(.12,.28),V(.105,.4)]),V(.16,.42),...arco(.165,.435,.014,-90,90,6),V(.12,.45),V(.15,.465),V(.145,.48),V(.09,.49),...mitra,V(.03,.755),...arco(0,.785,.035,-60,90,10)]);
  const ev=new Evaluator();
  const t=new Brush(new THREE.BoxGeometry(.025,.16,.5));t.position.set(.06,.66,0);t.rotation.z=-.75;t.updateMatrixWorld();
  return ev.evaluate(new Brush(g),t,SUBTRACTION).geometry;
}
function corona(r,y){ /* coppa della Donna e del Re */
  return [V(.12,y-.2),...liscia([V(.115,y-.18),V(.15,y-.08),V(r,y)]),V(r+.012,y+.012),V(r-.01,y+.025),V(r-.05,y+.03)];
}
function donna(){
  const g=tornio([...base(.34),...liscia([V(.23,.12),V(.17,.17),V(.13,.32),V(.11,.48)]),V(.18,.5),...arco(.18,.515,.015,-90,90,6),V(.13,.53),V(.165,.545),V(.155,.56),V(.11,.57),...corona(.2,.79),...liscia([V(.14,.82),V(.11,.835),V(.06,.85)]),V(.03,.855),...arco(0,.89,.042,-50,90,10)]);
  let b=new Brush(g);const ev=new Evaluator();
  for(let i=0;i<10;i++){const s=new Brush(new THREE.SphereGeometry(.03,16,12));const a=i/10*Math.PI*2;s.position.set(Math.cos(a)*.19,.815,Math.sin(a)*.19);s.updateMatrixWorld();b=ev.evaluate(b,s,ADDITION)}
  return b.geometry;
}
function re(){
  const g=tornio([...base(.35),...liscia([V(.24,.12),V(.17,.17),V(.135,.34),V(.115,.5)]),V(.185,.52),...arco(.185,.535,.015,-90,90,6),V(.135,.55),V(.17,.565),V(.16,.58),V(.115,.59),...corona(.195,.8),...liscia([V(.15,.83),V(.14,.86),V(.07,.885)]),V(0,.89)]);
  let b=new Brush(g);const ev=new Evaluator();
  const c1=new Brush(new THREE.BoxGeometry(.05,.15,.05));c1.position.y=.95;c1.updateMatrixWorld();
  const c2=new Brush(new THREE.BoxGeometry(.13,.045,.05));c2.position.y=.96;c2.updateMatrixWorld();
  b=ev.evaluate(b,c1,ADDITION);b=ev.evaluate(b,c2,ADDITION);
  return b.geometry;
}
function cavallo(){
  const piede=tornio([...base(.32),...liscia([V(.22,.12),V(.2,.15),V(.21,.17)]),V(.21,.18),V(0,.18)]);
  /* profilo della testa: guarda a sinistra (x negative) */
  const s=new THREE.Shape();
  const P=[[.19,.16],[.23,.26],[.235,.36],[.215,.46],[.17,.56],[.12,.64],[.10,.70],[.095,.77],[.06,.73],[.035,.75],[.0,.785],[-.015,.71],[-.06,.68],[-.13,.6],[-.2,.52],[-.245,.47],[-.255,.43],[-.235,.405],[-.17,.415],[-.13,.40],[-.09,.385],[-.05,.37],[-.02,.33],[-.06,.26],[-.12,.2],[-.16,.16]];
  s.moveTo(P[0][0],P[0][1]);s.splineThru(P.slice(1).map(([x,y])=>V(x,y)));s.lineTo(P[0][0],P[0][1]);
  const testa=new THREE.ExtrudeGeometry(s,{depth:.13,bevelEnabled:true,bevelThickness:.045,bevelSize:.035,bevelSegments:6,curveSegments:40});
  testa.translate(0,0,-.065);
  const ev=new Evaluator();
  let b=ev.evaluate(new Brush(piede),new Brush(testa),ADDITION);
  /* occhi e narici: piccoli incavi */
  for(const z of [.11,-.11]){const o=new Brush(new THREE.SphereGeometry(.022,12,10));o.position.set(-.08,.6,z);o.updateMatrixWorld();b=ev.evaluate(b,o,SUBTRACTION)}
  const n=new Brush(new THREE.SphereGeometry(.02,12,10));n.position.set(-.255,.45,.04);n.updateMatrixWorld();b=ev.evaluate(b,n,SUBTRACTION);
  /* criniera: solchi sul collo */
  for(let i=0;i<5;i++){const m=new Brush(new THREE.BoxGeometry(.02,.06,.35));m.position.set(.2-i*.015,.3+i*.075,0);m.rotation.z=.5+i*.08;m.updateMatrixWorld();b=ev.evaluate(b,m,SUBTRACTION)}
  return b.geometry;
}
const FORME={p:pedone,r:torre,b:alfiere,q:donna,k:re,n:cavallo};
const cache={};
const forma=t=>cache[t]||(cache[t]=FORME[t]());

/* ---------- materiali ---------- */
const carica=src=>new Promise(ok=>new THREE.TextureLoader().load(src,t=>{t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;ok(t)}));
const T={};
async function trame(){for(const n of ["bosso","palissandro","avorio","ebano","carrara","marquina"])T[n]=await carica(`trame/${n}.jpg`)}
function materiale(set,col){
  const w=col==="w",P=THREE.MeshPhysicalMaterial;
  switch(set){
    case "legno":return new P({map:w?T.bosso:T.palissandro,roughness:.42,clearcoat:.7,clearcoatRoughness:.25});
    case "avorio":return w?new P({map:T.avorio,roughness:.32,clearcoat:.4,sheen:.4,sheenColor:new THREE.Color("#fff6e0")})
                          :new P({map:T.ebano,roughness:.3,clearcoat:.9,clearcoatRoughness:.15});
    case "marmo":return new P({map:w?T.carrara:T.marquina,roughness:.18,clearcoat:1,clearcoatRoughness:.08});
    case "metallo":return w?new P({color:"#d9dde2",metalness:1,roughness:.22})
                           :new P({color:"#5c3d1b",metalness:1,roughness:.36});
    /* vetro vero (trasmissione): rifrange lo «studio» dietro (vedi fondale), così i bordi e gli spessori
       diventano scuri come nel cristallo e il pezzo bianco si stacca anche da una casa chiara */
    case "vetro":return w?new P({color:"#ffffff",metalness:0,roughness:.04,transmission:1,thickness:.9,ior:1.52,attenuationColor:new THREE.Color("#b9d3e3"),attenuationDistance:.9,clearcoat:1,envMapIntensity:1.3})
                         :new P({color:"#ffffff",metalness:0,roughness:.06,transmission:1,thickness:.9,ior:1.52,attenuationColor:new THREE.Color("#2a3a46"),attenuationDistance:.18,clearcoat:1,envMapIntensity:1.2});
  }
}

/* ---------- scena ---------- */
const cam=new THREE.OrthographicCamera(-.535,.535,.535,-.535,.1,20);
/* come nei set da torneo dipinti: i pezzi piccoli un po' più grandi del vero, così si leggono bene sulla casa */
const SCALA={p:1.28,n:1.08,b:1.1,r:1.2,q:1,k:.98};
{const el=14*Math.PI/180,d=5;cam.position.set(0,.44+Math.sin(el)*d,Math.cos(el)*d);cam.lookAt(0,.44,0)}
let _fondale=null;
function fondale(){ /* studio grigio-azzurro scuro con una striscia di luce: è ciò che il vetro rifrange */
  if(_fondale)return _fondale;
  const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d");
  const g=x.createLinearGradient(0,0,256,0);g.addColorStop(0,"#3a434c");g.addColorStop(.35,"#6f7c88");g.addColorStop(.5,"#c9d5de");g.addColorStop(.62,"#6f7c88");g.addColorStop(1,"#2e353c");
  x.fillStyle=g;x.fillRect(0,0,256,256);
  _fondale=new THREE.CanvasTexture(c);_fondale.colorSpace=THREE.SRGBColorSpace;return _fondale;
}
window.rendi=async function(set,col,tipo){
  if(!T.bosso)await trame();
  const sc=new THREE.Scene();sc.environment=ambiente;
  const key=new THREE.DirectionalLight("#fff4e6",2.2);key.position.set(-3,5,4);sc.add(key);
  const rim=new THREE.DirectionalLight("#dfe9ff",1.1);rim.position.set(3,3,-3);sc.add(rim);
  sc.add(new THREE.HemisphereLight("#ffffff","#5a4a3a",.5));
  const m=new THREE.Mesh(forma(tipo),materiale(set,col));
  if(tipo==="n")m.rotation.y=col==="w"?-.35:-.35; /* tre quarti: si vede il muso e un po' del fianco */
  else m.rotation.y=.6;
  m.scale.setScalar(SCALA[tipo]);
  sc.add(m);
  if(set!=="vetro"){renderer.render(sc,cam);return renderer.domElement.toDataURL("image/webp",.9)}
  /* vetro: 1) colore con il fondale dello studio (serve alla rifrazione), 2) sagoma per la trasparenza */
  sc.background=fondale();
  renderer.render(sc,cam);
  const colore=document.createElement("canvas");colore.width=colore.height=LATO;colore.getContext("2d").drawImage(renderer.domElement,0,0);
  const sag=new THREE.Scene();sag.background=new THREE.Color("#000");
  const ms=new THREE.Mesh(m.geometry,new THREE.MeshBasicMaterial({color:"#fff"}));ms.rotation.copy(m.rotation);ms.scale.copy(m.scale);sag.add(ms);
  renderer.render(sag,cam);
  const c2=document.createElement("canvas");c2.width=c2.height=LATO;c2.getContext("2d").drawImage(renderer.domElement,0,0);
  const a=colore.getContext("2d").getImageData(0,0,LATO,LATO),b=c2.getContext("2d").getImageData(0,0,LATO,LATO);
  for(let i=0;i<a.data.length;i+=4)a.data[i+3]=b.data[i];
  colore.getContext("2d").putImageData(a,0,0);
  return colore.toDataURL("image/webp",.9);
};
window.pronto=true;
