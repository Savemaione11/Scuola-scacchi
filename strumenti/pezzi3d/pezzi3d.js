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
/* Forme slanciate, da set da torneo «di lusso»: zoccolo basso e fine, fusto sottile e incavato,
   collarini sottili e netti, teste piccole. Altezza: Re 1, Donna .9, Alfiere .78, Cavallo .7, Torre .6, Pedone .48 */
function base(r){ /* zoccolo: filo in basso, gola, tondino, poi il fusto parte stretto */
  return [V(0,0),V(r,0),V(r,.014),...arco(r-.01,.026,.012,-30,90,6),V(r*.9,.04),...liscia([V(r*.88,.045),V(r*.8,.056),V(r*.79,.064)],4),...arco(r*.8,.07,.008,-90,90,5),V(r*.7,.08)];
}
function collare(r,y,t=.009){ /* collarino sottile: due tondini */
  return [V(r*.7,y-t),...arco(r-t,y,t,-90,90,6),V(r*.82,y+t+.002),...arco(r*.86-t*.7,y+2*t+.004,t*.7,-90,90,5),V(r*.6,y+3*t+.008)];
}
function tornio(pts,seg=128){
  const g=new THREE.LatheGeometry(pts.map(p=>V(Math.max(0,p.x),p.y)),seg);g.computeVertexNormals();return g;
}
function pedone(){
  return tornio([...base(.19),...liscia([V(.128,.085),V(.09,.13),V(.066,.2),V(.06,.24)]),...collare(.11,.255),V(.05,.29),...arco(0,.365,.082,-62,90,20)]);
}
function torre(){
  const g=tornio([...base(.215),...liscia([V(.145,.085),V(.122,.14),V(.108,.26),V(.112,.36),V(.13,.405)]),...collare(.16,.42,.008),V(.15,.455),...liscia([V(.15,.46),V(.158,.52),V(.165,.6)]),V(.165,.61),V(.125,.61),V(.125,.565),V(0,.565)]);
  let b=new Brush(g);const ev=new Evaluator();
  for(let i=0;i<3;i++){const t=new Brush(new THREE.BoxGeometry(.045,.06,.5));t.position.y=.6;t.rotation.y=i*Math.PI/3+Math.PI/6;t.updateMatrixWorld();b=ev.evaluate(b,t,SUBTRACTION)}
  return b.geometry;
}
function alfiere(){
  const mitra=[];for(let i=0;i<=24;i++){const t=i/24;const y=.47+t*.24;const r=.098*Math.sin(Math.PI*Math.pow(t,.72));mitra.push(V(Math.max(r,.012),y))}
  const g=tornio([...base(.2),...liscia([V(.135,.085),V(.095,.14),V(.068,.28),V(.058,.4)]),...collare(.115,.415),V(.055,.455),...mitra,V(.018,.715),...arco(0,.742,.026,-55,90,10)]);
  const ev=new Evaluator();
  const t=new Brush(new THREE.BoxGeometry(.016,.13,.4));t.position.set(.045,.63,0);t.rotation.z=-.7;t.updateMatrixWorld();
  return ev.evaluate(new Brush(g),t,SUBTRACTION).geometry;
}
function coppa(r,y0,y1){ /* coppa che si apre verso l'alto (Donna e Re) */
  return [V(.06,y0),...liscia([V(.065,y0+.01),V(.085,y0+(y1-y0)*.45),V(r,y1)],8),V(r+.008,y1+.008),V(r-.004,y1+.018),V(r-.03,y1+.02)];
}
function donna(){
  const g=tornio([...base(.235),...liscia([V(.158,.085),V(.105,.15),V(.074,.32),V(.064,.5)]),...collare(.125,.52),V(.06,.56),...coppa(.135,.57,.775),...liscia([V(.1,.8),V(.075,.815),V(.035,.83)]),V(.022,.835),...arco(0,.862,.03,-50,90,10)]);
  let b=new Brush(g);const ev=new Evaluator();
  for(let i=0;i<12;i++){const s=new Brush(new THREE.SphereGeometry(.018,14,10));const a=i/12*Math.PI*2;s.position.set(Math.cos(a)*.128,.8,Math.sin(a)*.128);s.updateMatrixWorld();b=ev.evaluate(b,s,ADDITION)}
  return b.geometry;
}
function re(){
  const g=tornio([...base(.245),...liscia([V(.165,.085),V(.11,.15),V(.078,.34),V(.068,.53)]),...collare(.13,.55),V(.064,.59),...coppa(.13,.6,.79),...liscia([V(.11,.81),V(.1,.835),V(.05,.858)]),V(0,.862)]);
  let b=new Brush(g);const ev=new Evaluator();
  const c1=new Brush(new THREE.BoxGeometry(.03,.12,.03));c1.position.y=.915;c1.updateMatrixWorld();
  const c2=new Brush(new THREE.BoxGeometry(.085,.028,.03));c2.position.y=.93;c2.updateMatrixWorld();
  b=ev.evaluate(b,c1,ADDITION);b=ev.evaluate(b,c2,ADDITION);
  return b.geometry;
}
function cavallo(){
  const piede=tornio([...base(.215),...liscia([V(.145,.085),V(.13,.11),V(.135,.13)]),V(.135,.14),V(0,.14)]);
  /* testa di profilo, slanciata: guarda a sinistra (x negative) */
  const s=new THREE.Shape();
  const P=[[.13,.12],[.165,.22],[.172,.32],[.158,.42],[.125,.52],[.09,.6],[.078,.66],[.075,.72],[.05,.685],[.03,.705],[.005,.74],[-.012,.67],[-.05,.64],[-.105,.57],[-.16,.5],[-.198,.455],[-.208,.42],[-.19,.398],[-.14,.405],[-.105,.392],[-.07,.378],[-.04,.36],[-.022,.32],[-.05,.25],[-.09,.18],[-.115,.12]];
  s.moveTo(P[0][0],P[0][1]);s.splineThru(P.slice(1).map(([x,y])=>V(x,y)));s.lineTo(P[0][0],P[0][1]);
  const testa=new THREE.ExtrudeGeometry(s,{depth:.08,bevelEnabled:true,bevelThickness:.035,bevelSize:.025,bevelSegments:8,curveSegments:48});
  testa.translate(0,0,-.04);
  const ev=new Evaluator();
  let b=ev.evaluate(new Brush(piede),new Brush(testa),ADDITION);
  for(const z of [.075,-.075]){const o=new Brush(new THREE.SphereGeometry(.016,12,10));o.position.set(-.065,.57,z);o.updateMatrixWorld();b=ev.evaluate(b,o,SUBTRACTION)}
  const n=new Brush(new THREE.SphereGeometry(.014,12,10));n.position.set(-.205,.43,.03);n.updateMatrixWorld();b=ev.evaluate(b,n,SUBTRACTION);
  for(let i=0;i<6;i++){const m=new Brush(new THREE.BoxGeometry(.012,.05,.3));m.position.set(.15-i*.012,.27+i*.065,0);m.rotation.z=.5+i*.07;m.updateMatrixWorld();b=ev.evaluate(b,m,SUBTRACTION)}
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
    case "vetro":return w?new P({color:"#ffffff",metalness:0,roughness:.02,transmission:1,thickness:.7,ior:1.5,attenuationColor:new THREE.Color("#dcebf4"),attenuationDistance:1.6,clearcoat:1,envMapIntensity:1.4,specularIntensity:1})
                         :new P({color:"#ffffff",metalness:0,roughness:.03,transmission:1,thickness:.7,ior:1.5,attenuationColor:new THREE.Color("#46535f"),attenuationDistance:.55,clearcoat:1,envMapIntensity:1.3,specularIntensity:1});
  }
}

/* ---------- scena ---------- */
const cam=new THREE.OrthographicCamera(-.535,.535,.535,-.535,.1,20);
/* come nei set da torneo dipinti: i pezzi piccoli un po' più grandi del vero, così si leggono bene sulla casa */
const SCALA={p:1.42,n:1.18,b:1.16,r:1.3,q:1.06,k:1.02};
{const el=14*Math.PI/180,d=5;cam.position.set(0,.44+Math.sin(el)*d,Math.cos(el)*d);cam.lookAt(0,.44,0)}
let _fondale=null;
function fondale(){ /* studio grigio-azzurro scuro con una striscia di luce: è ciò che il vetro rifrange */
  if(_fondale)return _fondale;
  const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d");
  /* studio fotografico: fondo grigio scuro con tre pannelli di luce verticali (danno al vetro i riflessi
     netti e i bordi scuri che lo fanno sembrare vetro e non plastica) */
  const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,"#3b444c");g.addColorStop(1,"#262c31");x.fillStyle=g;x.fillRect(0,0,256,256);
  for(const [cx,w,a] of [[.16,.07,.9],[.5,.16,1],[.86,.05,.75]]){const h=x.createLinearGradient((cx-w)*256,0,(cx+w)*256,0);
    h.addColorStop(0,"rgba(240,246,250,0)");h.addColorStop(.25,`rgba(240,246,250,${a})`);h.addColorStop(.75,`rgba(240,246,250,${a})`);h.addColorStop(1,"rgba(240,246,250,0)");
    x.fillStyle=h;x.fillRect((cx-w)*256,0,w*512,256)}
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
