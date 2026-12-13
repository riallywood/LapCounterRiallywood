# Riallywood Lap Counter: istruzioni

Riallywood gestisce le gare dell'autopista Scalextric a 4 corsie: gare singole, tornei, gare a rotazione, playoff, 24 Ore, prove libere e il campionato Mondiale. Legge i passaggi dal contagiri DS-300 (o li simula), calcola classifiche e statistiche e salva i PDF dei risultati.

Questo file è l'unica fonte del manuale: lo trovi nel repository (`ISTRUZIONI.md`) e dentro l'app (menu laterale, voce **Istruzioni**).

## 1. Avviare l'app

| Cosa vuoi fare | Come |
|---|---|
| Provare subito, senza installare | doppio clic su `desktop-app\PROVA-SENZA-INSTALLARE.bat` |
| Creare l'installer per Windows | doppio clic su `desktop-app\COSTRUISCI.bat` (serve Node.js LTS); l'installer compare nella cartella `dist` |
| Usarla nel browser | apri `Riallywood.html` (file singolo). Funziona, ma senza il collegamento al DS-300 e salvando i dati nel browser |

## 2. Primo avvio: le Impostazioni

Apri **Impostazioni** (in basso nel menu) e poi premi **Salva**.

- **Connessione Airtable.** API Key, Base ID e nome tabella per automobili (`Cars`) e piloti (`Drivers`). Il tasto *Testa* verifica la connessione. La chiave è personale: non scriverla mai in file condivisi o nel repository.
- **Dati demo.** *Carica demo* inserisce i piloti iscritti 26/27 e le auto reali della collezione, utile per provare senza Airtable.
- **Termine gara.** *Bandiera a scacchi* (predefinito): arrivato il primo, gli altri completano solo il giro in corso. *Tutti i giri*: ogni pilota completa i giri previsti.
- **Giro minimo (secondi).** Un passaggio che chiude un giro più corto di questo valore viene ignorato (falso segnale, altra auto, cambio corsia) e il suo tempo si somma al giro successivo. Predefinito 14 s. Con 0 il controllo è disattivato.
- **Annunci vocali e effetti sonori.** Miglior giro della corsa e del torneo, metà gara, vincitore, fanfara a fine gara, rumore d'auto a ogni passaggio. Ognuno si attiva o disattiva, con il tasto *Prova*, e gli effetti hanno un loro volume.
- **Cartella risultati.** Dove vengono salvati i PDF. Predefinita: `Documenti\Riallywood\Cartella risultati`.

## 3. La Dashboard e i tipi di gara

La Dashboard propone due righe di box:

- **Gara singola, Torneo, Gara a rotazione, Playoff**
- **24 Ore, Prove libere, Mondiale, Ranking piloti**

### Gara singola
Una gara veloce con i piloti e le auto che scegli, a giri o a tempo.

### Torneo
Più batterie, con rotazione di corsie e punteggio per posizione. A fine gara compare la **Classifica finale**, poi puoi passare ai playoff.

### Gara a rotazione
4 piloti, 4 manche **a tempo** (predefinito 2,5 minuti), ognuno guida una volta su ciascuna corsia.

- **Prima manche:** conto alla rovescia 5…1 e VIA per tutti insieme.
- **Manche successive:** partenze scaglionate. Prima del conto alla rovescia una striscia verde mostra **chi parte subito**. Poi parte un conto alla rovescia di 1 secondo a numero, e al VIA parte il primo. Gli altri partono quando sentono a voce il **colore della loro corsia** e un **bip**, dopo il loro distacco.
- **Ritardo di partenza:** misurato in secondi. Dipende dal distacco accumulato nelle manche precedenti. Un giro perso viene valutato con il miglior giro del pilota in quella manche.
- **Classifica dopo ogni manche:** posizione (1-4), nome con il ranking globale tra parentesi, distacco dal primo in secondi. Sotto: i riquadri delle manche già giocate e il miglior giro assoluto.

### Playoff
Tabellone a eliminazione per 6-12 piloti. Alla creazione scegli il **formato dei turni**, uguale per tutto il playoff fino alla finale (si può cambiare finché il playoff non è iniziato):

- **A rotazione** (predefinito): ogni turno è una gara a rotazione di 4 manche a tempo, con distacchi.
- **Gara secca**: ogni turno è una sola gara a **giri** (predefinito 10, valore separato dai minuti della rotazione). Partono tutti insieme dopo il conto alla rovescia 5…1; vale il tipo di «Termine gara» impostato. **Nessun sorteggio**: sei tu a mettere i 4 piloti sulle corsie, in ogni turno. Nei turni con qualificati puoi scambiare tra loro tutti e 4 i posti, ma i qualificati non tornano nel gruppo dei piloti da assegnare. La classifica del turno è l'ordine d'arrivo (giri, poi tempo). Le auto restano quelle fisse di ogni corsia.

I playoff salvati in precedenza restano a rotazione.

### 24 Ore
Squadre di 2 piloti, 4 batterie, distacchi cumulati. Usa lo stesso motore a tempo della gara a rotazione.

### Prove libere
4 corsie, tempi senza limite di giri. Utili per provare le auto e raccogliere tempi.

### Mondiale
Classifica dei gran premi: contano i migliori 5 risultati.

**Come si assegnano i punti.** Un GP ha due gare: **Gara 1** (di solito il torneo) e **Gara 2** (di solito il playoff, oppure una gara a squadre come la 24 Ore). A fine di ogni gara (torneo, rotazione, playoff, 24 Ore) compare «Salvare nel Mondiale?»: scegli il numero del GP, la gara (1 o 2) e lo schema, controlla i punti e togli la spunta ai piloti che non contano.

- **Schemi** (modificabili in Impostazioni): *Ridotto* 8-7-6-5-4-3-2-1 (Speed Race F1), *Esteso* 25-18-15-12-10-8-6-4-2-1 (Gran Premio F1), *24 Ore* 12-8-4-1 (stessi punti ai due piloti di una squadra).
- **Bonus miglior giro**: 3 punti (modificabili) al pilota col giro più veloce in assoluto, **solo nelle gare a torneo**, anche se è fuori dai punti.
- **Nessuna sovrascrittura**: la gara si *aggiunge* al GP senza toccare l'altra. Se la Gara 1 o la Gara 2 di quel GP è già occupata da un'altra gara, il salvataggio è rifiutato e scegli un altro slot o GP. Salvare di nuovo la stessa gara aggiorna i suoi punti.
- Il totale di un GP è Gara 1 + Bonus giro + Gara 2. Nell'**Excel** il foglio «Dettaglio GP» mostra le tre componenti e la somma per ogni pilota e GP.
- La **gara singola** non propone il salvataggio nel Mondiale.
- Una gara simulata si salva solo come test, mai in un GP reale.

### Simulazione
Quasi ogni gara ha il tasto **Simula** (tempi casuali, per provare). **Le gare simulate non entrano nel database dei giri e non cambiano il ranking.**

### Durante la gara
Ogni corsia mostra l'**ultimo distacco dal leader**, misurato al suo ultimo passaggio. Cambia solo quando quella corsia taglia di nuovo il traguardo. Compare «N giri» solo se il pilota è davvero doppiato. Se una corsia era prima all'ultimo passaggio ed è stata superata, mostra «—» finché non ripassa.

## 4. Classifiche, PDF e statistiche

- **Classifiche** dopo ogni manche e finale: stessa schermata, per rotazione e playoff.
- **PDF semplificati.** Torneo e rotazione: classifica, punti GP e tre tabelle pilota × corsia (migliore, posizione, media). Playoff: classifica e tabellone. Si salvano nella cartella risultati, insieme ai dati in formato JSON.
- **Statistiche di fine gran premio:** risultati di piloti, corsie e automobili **di quel gran premio**, pubblicate solo alla fine dell'intero GP, non a ogni batteria.

## 5. Archivio

- **Piloti** e **Automobili:** anagrafica, foto delle auto (sincronizzate da Airtable nella cartella `Documenti\Riallywood\Foto auto`).
- **Storico:** le gare passate, con i risultati.
- **Rating piloti:** vedi il paragrafo seguente.

### Come si calcola il ranking
Il ranking è un rating **Elo a coppie**.

- Contano le gare vere, in ordine di data. Non contano le simulate né le 24 Ore. Per le gare a rotazione conta solo la manche 4.
- Partenza a 200 punti, più un aggiustamento dal database (posizione nella classifica 25/26 e fascia A-E).
- Per ogni gara, ogni pilota è confrontato con ciascun avversario: variazione = 24 × (somma dei risultati reali − attesi) ÷ (piloti − 1). Minimo 10.
- **Ranking globale** (numero tra parentesi accanto al nome): posizione per rating.
- **Forma, ultime 5 gare:** media delle prestazioni nelle ultime 5 gare, dove prestazione = rating medio degli avversari + 800 × (punteggio − 0,5). «In forma» o «in calo» compaiono se la forma si discosta di almeno 25 punti dal rating.
- I valori 24, 18 e 800 e le fasce sono **scelte di taratura**, non verificate sui risultati futuri. Con poche gare pesa ancora il punto di partenza.

## 6. Analisi

- **Analisi corsie:** confronto delle corsie a partire dai risultati delle gare.
- **Statistiche per corsia avanzate:** analizza i singoli giri registrati nel database dei giri. Le gare simulate e quelle precedenti all'introduzione del database non ci sono.
  - **Filtri:** circuito, senso di marcia, tipo di gara, data, giro minimo (parte dal valore delle Impostazioni, 14 s) e scarto incidente (predefinito 30%).
  - **Scarti:** prima i giri segnalati (partenza, anomalo, escluso, corretto), poi i giri sotto il minimo (falsi passaggi), poi i giri oltre il 30% sopra il migliore dello stesso pilota sulla stessa corsia (incidenti, contati a parte).
  - **Indicatori:** giri analizzati, migliore, medio, mediana, P10, scarto interquartile, incidenti ogni 100 giri, costo medio di un incidente, variazione giro su giro, indice corsia normalizzato per pilota (con errore standard).
  - **Solidità:** etichette in base ai giri analizzati: sotto 30 «poco solido», fino a 100 «discreto».

## 7. Diagnostica e DS-300

La voce **Diagnostica** serve a leggere i dati grezzi del DS-300 dalla porta COM (porta, baud, dati, parità, stop; tasto *Connetti*).

- Prima di collegarti, chiudi PC Lap Counter: una porta COM può essere usata da un solo programma alla volta.
- Poi fai passare un'auto sul traguardo e premi il pulsante della corsia nello stesso momento, per associare i byte ricevuti al passaggio.
- Nelle gare, la modalità reale usa lo stesso collegamento; la modalità simulata no.

## 8. Dove sono i dati

- **App desktop:** i dati stanno nella cartella dati dell'app (userData di Electron). PDF, JSON e log seriali stanno in `Documenti\Riallywood`.
- **Versione browser (`Riallywood.html`):** i dati stanno nel browser del computer. Cambiando browser o cancellando i dati del sito, spariscono: fai copie dei PDF.
- **Backup consigliato:** copia periodicamente la cartella `Documenti\Riallywood`.

## 9. Per chi sviluppa

```
desktop-app/
  src/main/        processo principale Electron (porta seriale, file, PDF)
  src/renderer/    interfaccia: index.html (un solo file), audio, dati demo
  assets/          icone
ISTRUZIONI.md      questo manuale
tools/             script di supporto
```

- **Provare:** `cd desktop-app && npm install && npm start`.
- **Installer Windows:** `npm run build:win`.
- **Aggiornare il manuale nell'app dopo aver modificato `ISTRUZIONI.md`:** `python3 tools/embed_istruzioni.py`, che copia il testo dentro `index.html`.
- Non salvare mai chiavi Airtable nel repository.

## 10. Cose ancora da verificare sul PC di gara

- Lettura reale del DS-300 e associazione delle corsie.
- Cartelle Windows e primo salvataggio di un PDF vero.
- Prima sincronizzazione Airtable.
- Una 24 Ore vera, con audio reale.
- La tabella delle statistiche avanzate sullo schermo piccolo (910×512): ha 12 colonne e scorre in orizzontale.

## 11. Limiti noti

- La schermata finale del torneo mostra ancora i punti «Sprint» con la scala ridotta, anche se per il Mondiale hai scelto un altro schema: fa fede il riepilogo salvato nel Mondiale.
- Un pilota il cui ritardo accumulato supera la durata della manche non parte: il suo distacco è sottostimato.
- Lo scarto del 30% nelle prove libere (riferimento in gara) e quello delle statistiche avanzate (migliore dello stesso pilota sulla stessa corsia) non coincidono.
