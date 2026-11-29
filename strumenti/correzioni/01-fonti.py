#!/usr/bin/env python3
"""Toglie i riferimenti a fonti, libri, pagine e curatori rimasti nei testi e riscrive le sezioni
«come leggere una fonte» come contenuto storico. Ripetibile: se il testo è già corretto non cambia nulla.
Uso: python3 strumenti/correzioni/01-fonti.py   (dalla radice del repository)"""
import json,re,pathlib
R=pathlib.Path(__file__).resolve().parents[2]
F=R/"public/dati/biblioteca/argomenti.json"
A=json.loads(F.read_text())
D={a["id"]:a for a in A}
n=0
def sost(id,vecchio,nuovo):
    global n
    s=D[id]["spiegazione"]
    if vecchio in s:
        D[id]["spiegazione"]=s.replace(vecchio,nuovo);n+=1
def sezione(id,titolo,nuovo):
    """sostituisce il testo (titolo compreso) della sezione «## titolo» fino alla sezione successiva"""
    global n
    s=D[id]["spiegazione"];m=re.search(r"## "+re.escape(titolo)+r"\n.*?(?=\n## |\Z)",s,re.S)
    if m:
        D[id]["spiegazione"]=(s[:m.start()]+nuovo.strip("\n")+s[m.end():]).rstrip("\n");n+=1

# Philidor: didascalia con titolo, pagine e «copia consultata»
sost("storia-philidor-modenesi","Nella seconda partita della copia consultata, il Nero risponde","In una partita giocata da Philidor, il Nero risponde")
sost("storia-philidor-modenesi","| Philidor, Analyse du jeu des échecs, seconda partita, p. 27 a stampa e p. 62 del PDF. La trascrizione si ferma dopo 7…c5.","| Una partita di Philidor: il Nero risponde ...c6 all'Alfiere in c4 e dopo e5 reagisce al centro con ...c5.")

# Ottocento: niente libri di torneo, curatori, Hastings
sezione("storia-ottocento","Perché i libri dei tornei sono utili","""## I tornei e le partite annotate

Dal 1851 i tornei internazionali accostano le partite agli avversari e alle note di commento. Si può vedere se una variante appare una sola volta o ricorre in più partite, e confrontare ciò che i commentatori ritenevano decisivo con le idee che emergono oggi. Le partite commentate dell'epoca sono il materiale da cui nascono le prime regole di strategia.""")
sezione("storia-ottocento","Una lettura in due passaggi","""## Una lettura in due passaggi

Scegli una partita annotata di un torneo dell'Ottocento e fermati alla prima scelta che modifica il centro o la sicurezza del Re. Scrivi due mosse candidate prima di leggere il commento. Poi prova a capire quale criterio usa il commento e se la variante citata era una possibilità analizzata o la mossa effettivamente giocata.""")

# Medioevo: niente titoli di raccolte
sezione("storia-medioevo","Come leggere un problema medievale","""## Come leggere un problema medievale

Conviene distinguere le regole del gioco dai problemi di matto. Nei problemi il diagramma può supporre movimenti antichi o condizioni stabilite dal problema stesso. Prima di ricostruire una posizione, identifica il significato dei nomi dei pezzi e quale tipo di matto o di vittoria viene richiesto. Verifica se Donna e Alfiere si muovono come negli scacchi di oggi.""")
sezione("storia-medioevo","Che cosa dice davvero il documento","""## Problema o partita?

Un problema copiato più volte dice che quella posizione era apprezzata, non da dove viene. Una posizione di partita vera richiede altre prove: i nomi dei giocatori, il luogo, il percorso delle mosse. Questi indizi servono per capire quale storia racconta la scacchiera.""")

# Nascita degli scacchi moderni: niente manoscritti e trattati per nome
sezione("storia-nuovi-scacchi","Riconoscere che cosa sta documentando una fonte","""## Come si riconosce una partita del gioco nuovo

Le prime partite del gioco moderno si riconoscono dai movimenti della Donna e dell'Alfiere, che ora attraversano la scacchiera. Prima di convertire un esempio in notazione moderna, individua chi muove, il movimento della Donna e dell'Alfiere e l'eventuale regola relativa al Re.

Un esempio antico può richiedere regole diverse per essere rigiocato fedelmente: l'arrocco, per esempio, aveva forme diverse da regione a regione.""")
sost("storia-nuovi-scacchi","sono i trattati di Lucena, e di Damiano, che mostrano","sono i libri di Lucena e di Damiano, che mostrano")

# Italiani e spagnoli
sezione("storia-scuole-italiana-spagnola","Leggere le aperture nei trattati","""## Come si studiavano le aperture

I giocatori del Cinquecento imparavano le aperture come una serie di problemi: una sequenza di mosse, la minaccia che nasce, le risposte che il difensore deve conoscere. La stessa sequenza serviva da analisi, da esempio didattico o da ricordo di una partita famosa, e spesso non si sa chi l'abbia davvero giocata.

Per questo conviene presentare le linee antiche per quello che sono, esempi per insegnare, e non come risultati di torneo: una continuazione ipotetica resta ipotetica, anche se compare in molti libri.""")
sost("storia-scuole-italiana-spagnola","Pubblica un trattato che analizza le aperture","Pubblica un libro che analizza le aperture")

# Carrera
sost("storia-carrera-vantaggio","L’opera di Pietro Carrera del 1617 esamina, fra gli altri, un vantaggio","Nel 1617 il siciliano Pietro Carrera descrive, fra gli altri, un vantaggio")
sost("storia-carrera-vantaggio","## Come leggere il documento\n\nCarrera interrompe qui la variante.","## Come si prova sulla scacchiera\n\nCarrera interrompe qui la variante.")

# Automa
sezione("storia-automa-turco","Come leggere una testimonianza sull'automa","""## Che cosa videro gli spettatori

Le esibizioni del Turco univano un apparato visibile e una decisione scacchistica che lo spettatore non poteva osservare: per capire il fenomeno conviene distinguere ciò che il pubblico vide, ciò che gli organizzatori dichiararono e ciò che si ricostruì solo dopo. Il racconto resta prezioso per capire l'impressione suscitata dalla macchina, anche se lascia aperto chi manovrasse in una singola esibizione.""")
sost("storia-automa-turco","\n\nSe una raccolta attribuisce all'automa una partita, controlla quante informazioni permette di verificare: una sequenza di mosse consente di studiarne il gioco, ma per attribuirla a un operatore preciso serve un altro riscontro. I racconti più famosi sono spesso più dettagliati della documentazione disponibile.","\n\nI racconti più famosi sono spesso più dettagliati di ciò che si può davvero verificare: una sequenza di mosse permette di studiare il gioco dell'automa, ma non di sapere chi lo guidasse.")

# Il metodo non porta il nome di un autore
for a in A:
    for k in ("titolo","unita"):
        if a.get(k)=="Calcolo alla Dvoretsky":a[k]="Calcolo profondo";n+=1
F.write_text(json.dumps(A,ensure_ascii=False,indent=1)+"\n")

for f,v,nv in (("src/areas/scuola/curriculum.js","'Calcolo alla Dvoretsky'","'Calcolo profondo'"),
               ("src/areas/scuola/lessons/dvoretsky.js","Calcolo alla Dvoretsky","Calcolo profondo")):
    p=R/f;s=p.read_text()
    if v in s:p.write_text(s.replace(v,nv));n+=1
print(f"{n} correzioni applicate")
