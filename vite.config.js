import {defineConfig} from "vite";
import {readFileSync,writeFileSync,readdirSync,statSync} from "node:fs";
import {join,relative} from "node:path";
import {createHash} from "node:crypto";

/* Uso offline: dopo la build si elencano tutti i file di dist/ con un'impronta del contenuto
   e si scrive dist/sw.js (service worker) con l'elenco dentro.
   «nucleo» = file scaricati subito alla prima visita; gli altri (puzzle, reti Maia) si salvano
   quando si usano oppure con «Scarica tutto» dal Profilo. */
function offline(){
  let dir="dist";
  return {
    name:"scuola-offline",
    apply:"build",
    configResolved(c){dir=c.build.outDir},
    closeBundle(){
      const tutti=[];
      const giro=d=>{for(const n of readdirSync(d)){const p=join(d,n);statSync(p).isDirectory()?giro(p):tutti.push(p)}};
      giro(dir);
      const file={};
      for(const p of tutti){
        const r=relative(dir,p).split("\\").join("/");
        if(r==="sw.js"||/\.(txt|md)$/.test(r))continue;
        const b=readFileSync(p);
        file[r]={h:createHash("sha1").update(b).digest("hex").slice(0,12),b:b.length};
      }
      const extra=r=>r.startsWith("pezzi/")||(r.startsWith("scacchiere/")&&!r.startsWith("scacchiere/acero-"))||r.startsWith("dati/gioca/maia/")||(r.startsWith("dati/allenamento/puzzle/")&&!r.endsWith("indice.json"))
        ||(/\.woff2$/.test(r)&&!/-latin-(wght|opsz)-normal/.test(r));
      const nucleo=Object.keys(file).filter(r=>!extra(r)).sort();
      const versione=createHash("sha1").update(JSON.stringify(file)).digest("hex").slice(0,10);
      const tpl=readFileSync("src/sw/sw.js","utf8");
      writeFileSync(join(dir,"sw.js"),tpl.replace("self.__VERSIONE__",JSON.stringify(versione))
        .replace("self.__FILE__",JSON.stringify(Object.fromEntries(Object.entries(file).map(([k,v])=>[k,[v.h,v.b]]))))
        .replace("self.__NUCLEO__",JSON.stringify(nucleo)));
    }
  };
}

// base relativa: il sito funziona sia su un dominio sia in una sottocartella (GitHub Pages).
export default defineConfig({base:"./",plugins:[offline()]});
