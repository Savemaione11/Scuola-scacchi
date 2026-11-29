#!/usr/bin/env python3
"""Rimette in ordine progressivo: nessuna voce o lezione prima di ciò che serve per capirla.
Corregge prerequisiti al contrario o troppo alti, l'ordine scelto a mano della Biblioteca (ordine.json)
e l'ordine delle lezioni nei capitoli (curriculum.js). Ripetibile. Uso: python3 strumenti/correzioni/03-ordine.py"""
import json,pathlib,re
R=pathlib.Path(__file__).resolve().parents[2]
B=R/"public/dati/biblioteca"
A=json.loads((B/"argomenti.json").read_text());D={a["id"]:a for a in A}
O=json.loads((B/"ordine.json").read_text())
n=0
def togli_prereq(id,q):
    global n
    if q in D[id]["prerequisiti"]:D[id]["prerequisiti"].remove(q);n+=1
def aggiungi_prereq(id,q):
    global n
    if q not in D[id]["prerequisiti"]:D[id]["prerequisiti"].append(q);n+=1
def prima(sez,x,y):
    """nell'ordine della sezione mette x subito prima di y"""
    global n
    l=O[sez]
    if x in l and y in l and l.index(x)>l.index(y):
        l.remove(x);l.insert(l.index(y),x);n+=1

# Le combinazioni a due mosse mettono insieme i motivi tattici: vengono dopo, non prima
for m in ("attrazione","deviazione","sgombero","interferenza"):
    togli_prereq(m,"combinazioni-due-mosse");aggiungi_prereq("combinazioni-due-mosse",m)
# prerequisiti di livello più alto della voce che li richiede
togli_prereq("donna-contro-torre-e-pedone","finali-tablebase");togli_prereq("donna-contro-torre-e-pedone","fortezze-difensive")
togli_prereq("carlsbad","colonne-aperte")
if D["ap-tarrasch"]["livello"]<D["pedone-isolato"]["livello"]:D["ap-tarrasch"]["livello"]=D["pedone-isolato"]["livello"];n+=1
# ordine scelto a mano
prima("tattica","combinazioni-due-mosse","mossa-intermedia") if "mossa-intermedia" in O["tattica"] and O["tattica"].index("combinazioni-due-mosse")>O["tattica"].index("mossa-intermedia") else None
prima("pezzi","qualita-in-piu","scambio-qualita")
prima("pedoni","pedoni-sospesi","pedone-arretrato")
prima("attacco","attacco-togliere-ostacoli","tre-condizioni-attacco")
prima("matti","matto-in-due","autoblocco")
prima("storia","storia-scuole-italiana-spagnola","storia-carrera-vantaggio")
# combinazioni-due-mosse dopo i quattro motivi
l=O["tattica"]
if "combinazioni-due-mosse" in l:
    ult=max(l.index(m) for m in ("attrazione","deviazione","sgombero","interferenza"))
    if l.index("combinazioni-due-mosse")<ult:l.remove("combinazioni-due-mosse");l.insert(l.index("interferenza")+1 if l.index("interferenza")==ult-0 else ult,"combinazioni-due-mosse");n+=1
# la sezione «finali» ha finali-tablebase molto in là: donna-contro-torre-e-pedone non la richiede più (vedi sopra)

(B/"argomenti.json").write_text(json.dumps(A,ensure_ascii=False,indent=1)+"\n")
(B/"ordine.json").write_text(json.dumps(O,ensure_ascii=False,indent=1)+"\n")

# Scuola: ordine delle lezioni nei capitoli
F=R/"src/areas/scuola/curriculum.js";s=F.read_text()
def capitolo(titolo):
    m=re.search(r"(\['"+re.escape(titolo)+r"','[^\n]*?','(?:[^'\n]|\\')*?'\])",s);return m
def lez(titolo):
    m=re.search(r"\['"+re.escape(titolo)+r"',(?:'[^'\n]*'|\"[^\"\n]*\"),'([^']*)'\]",s)
    return m
def muovi(titolo,f):
    """f riceve la lista di id e la restituisce riordinata"""
    global s,n
    m=re.search(r"(\['"+re.escape(titolo)+r"',(?:'(?:[^'\\\n]|\\')*'),')([^']*)('\])",s)
    ids=m.group(2).split();nuovo=f(list(ids))
    if nuovo!=ids:s=s[:m.start(2)]+" ".join(nuovo)+s[m.end(2):];n+=1
def sposta_prima(ids,x,y):
    if x in ids and y in ids and ids.index(x)>ids.index(y):ids.remove(x);ids.insert(ids.index(y),x)
    return ids
def togli(ids,x):
    return [i for i in ids if i!=x]
def dopo(ids,x,y):
    if x in ids and y in ids and ids.index(x)<ids.index(y):ids.remove(x);ids.insert(ids.index(y)+1,x)
    return ids
# case-deboli serve a chi studia il pedone isolato: va nel capitolo dei pedoni, subito dopo l'introduzione
muovi("Case deboli e avamposti",lambda l:togli(l,"case-deboli"))
muovi("La struttura dei pedoni",lambda l:(l.insert(l.index("pedone-isolato"),"case-deboli") if "case-deboli" not in l and "pedone-isolato" in l else None) or l)
# la qualità in più prima di Donna contro Torre; lo scambio di qualità dopo la profilassi
muovi("Torri e Donna",lambda l:sposta_prima(togli(l,"scambio-qualita"),"qualita-in-piu","donna-contro-torre-pezzo"))
muovi("Piani e valutazione",lambda l:(l.insert(l.index("profilassi")+1,"scambio-qualita") if "scambio-qualita" not in l and "profilassi" in l else None) or l)
# la difesa attiva prima della profilassi e di ciò che ne dipende
muovi("Il Re sotto attacco",lambda l:togli(l,"difesa-attiva"))
muovi("Piani e valutazione",lambda l:(l.insert(l.index("profilassi"),"difesa-attiva") if "difesa-attiva" not in l and "profilassi" in l else None) or l)
# debolezze del re arroccato prima della sicurezza del re
muovi("Il Re sotto attacco",lambda l:sposta_prima(l,"debolezze-re-arroccato","sicurezza-del-re"))
F.write_text(s)
print(n,"correzioni applicate")
