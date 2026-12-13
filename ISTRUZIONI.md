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
- **Cartella risultati.** Dove l'app salva tutti i suoi file. Predefinita: `Documenti\Riallywood\Cartella risultati`. Dentro ci sono sempre cinque sottocartelle:
  - *Risultati GP*: PDF e dati JSON di tornei, gare a rotazione, playoff e GP;
  - *Archivio gare*: una copia di ogni gara, i PDF delle gare singole e dello Storico;
  - *Prove libere*: le sessioni di prove libere;
  - *Database giri*: `Giri_tutti.xlsx`, `Record_auto.xlsx`, `Record_piloti.xlsx` (si aprono con Excel o LibreOffice Calc);
  - *Classifica Mondiale*: l'Excel della classifica e le copie dopo ogni GP.

## 3. La Dashboard e i tipi di gara

La Dashboard propone due righe di box:

- **Gara singola, Torneo, Gara a rotazione, Playoff**
- **24 Ore, Prove libere, Mondiale, Ranking piloti**

**Senso di marcia.** All'inizio di ogni gara (gara singola, torneo, gara a rotazione, playoff, 24 Ore, prove libere) l'app chiede se si corre in senso **orario** (proposto per primo) o **antiorario**. Lo chiede una volta sola: vale per tutte le batterie e le manche di quella gara. Il playoff nato da un torneo eredita il senso del torneo.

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
Tabellone a eliminazione per 6-12 piloti (1° turno, 2° turno, semifinale, finale). Alla creazione, dal menu o dopo un torneo, si sceglie la **formula**, valida per tutti i turni:
- **Gara secca** (a giri, 10 proposti): ogni turno è una sola gara a 4 e passano i primi all'arrivo. Quando un turno finisce, i qualificati compaiono in giallo nel turno successivo («Qualificati: trascinali su una corsia libera»): trascina ognuno su una corsia libera (o clic sul pilota e poi sulla corsia). Puoi anche scambiare le corsie trascinando un pilota sull'altro. Il turno si avvia solo con le 4 corsie assegnate.
- **A rotazione** (4 manche a tempo): ognuno corre su tutte le corsie, partenze scaglionate; i qualificati vanno da soli nei posti del turno successivo.

A fine turno si torna al tabellone con **▶ Al tabellone** e il turno dopo si avvia con **▶ Avvia**. I playoff creati in versioni precedenti si aprono come «a rotazione».

### 24 Ore
Squadre di 2 piloti, 4 batterie, distacchi cumulati. Usa lo stesso motore a tempo della gara a rotazione.

### Prove libere
4 corsie, tempi senza limite di giri. Utili per provare le auto e raccogliere tempi.

### Mondiale
Classifica dei gran premi: contano i migliori 5 risultati (si può cambiare per ogni stagione).

**Quando si decide se una gara vale.** Non si chiede più all'inizio: alla **fine** di un torneo, di una gara a rotazione, di un playoff o di una 24 Ore compare la finestra **«Vale per il Mondiale?»** con:
- **Stagione** (proposta quella in corso; si può crearne una nuova da lì);
- **GP n.** (proposto il prossimo libero) e **fase**: *Fase 1 · Torneo (Sprint)* o *Fase 2 · Playoff*;
- **Schema punti**: *Sprint* (8-7-6-5-4-3-2-1) o *Gran Premio F1* (25-18-15-12-10-8-6-4-2-1). Proposti: Sprint per torneo, rotazione e 24 Ore, F1 per il playoff.

Una riga grande riassume la scelta (es. «Mondiale 26-27 · GP 4 · Fase 1 · Torneo»). Con **Sì** si passa al riepilogo dei punti, dove si può togliere la spunta a chi non conta (gli altri salgono di posizione). **Non vale** chiude senza punti; **Decido dopo** la ripropone alla prossima apertura. Le gare simulate non valgono mai. Nella 24 Ore i due piloti della squadra prendono gli stessi punti. Il playoff nato da un torneo propone la stessa stagione e lo stesso GP del torneo.

**Correggere un errore.** Nella classifica finale il tasto **Cambia** riapre la finestra: se sposti la gara su un altro GP l'app chiede se togliere i punti da quello di prima. Nella pagina Mondiale: **✖ Sprint** / **✖ Playoff** accanto a un GP tolgono i punti di quella fase; **🌍 Assegna una gara** elenca tornei, rotazioni, playoff e 24 Ore conclusi e salvati e permette di assegnarli (o riassegnarli) in un secondo momento.

**Stagioni.** In alto nella pagina Mondiale scegli la stagione da vedere. **➕ Nuova stagione** ne crea una (es. 27-28), **★ Rendi stagione in corso** cambia quella proposta a fine gara. Le stagioni passate restano consultabili e non cambiano. Il filtro «Iscritti al Mondiale» comprende chi ha almeno un GP nella stagione in corso, oltre ai piloti con la casella *Mondiale 26/27* di Airtable.

**Importa Excel** (riquadro *Gran Premi*): scegli un file .xlsx (anche salvato con LibreOffice Calc) con una riga per pilota, una colonna **Pilota** e le colonne **GP1, GP2, …** con i punti totali di ogni GP. Va bene anche il file creato da *Esporta Excel* (cartella *Classifica Mondiale*). Cella vuota vuol dire GP non disputato; le righe "Totale" e le altre colonne si ignorano. Dopo il controllo degli abbinamenti dei nomi, **fa fede l'Excel**: tutti i GP dell'app vengono sostituiti e quelli che nel file non ci sono vengono cancellati. Resta solo il totale di ogni GP, senza la divisione Sprint/Playoff. Se poi giochi una gara valida per un GP importato, l'app chiede se sostituirne i punti.

### Simulazione
Quasi ogni gara ha il tasto **Simula** (tempi casuali, per provare). **Le gare e i tornei simulati non vengono salvati**: niente Storico, PDF, archivio, database giri, punti del Mondiale né ranking. Le gare di prova salvate con le versioni precedenti vengono tolte al primo avvio (una copia resta nella cartella dati, sottocartella `_eliminate`).

### Durante la gara
Ogni corsia mostra l'**ultimo distacco dal leader**, misurato al suo ultimo passaggio. Cambia solo quando quella corsia taglia di nuovo il traguardo. Compare «N giri» solo se il pilota è davvero doppiato. Se una corsia era prima all'ultimo passaggio ed è stata superata, mostra «—» finché non ripassa.

## 4. Classifiche, PDF e statistiche

- **Classifiche** dopo ogni manche e finale: stessa schermata, per rotazione e playoff.
- **PDF semplificati.** Torneo e rotazione: classifica, punti GP e tre tabelle pilota × corsia (migliore, posizione, media). Playoff: classifica e tabellone. Si salvano nella cartella risultati, sottocartella *Risultati GP*, insieme ai dati in formato JSON.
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
- **Database giri:** ogni giro vero (non le simulazioni) è salvato con data e ora, tipo di gara, evento, batteria, circuito, senso di marcia, corsia, pilota, auto, classe, TR e magnete dell'auto in quel momento, numero e tempo del giro. Il file `Giri_tutti.xlsx` è nella cartella risultati, sotto *Database giri*. Nei giri registrati prima del 12 dicembre 2026 il magnete è vuoto.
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

### Aggiornamenti
All'avvio l'app (Riallywood.exe) controlla su GitHub se c'è una versione nuova. Se c'è, mostra le novità e chiede **Aggiorna ora / Più tardi**: con *Aggiorna ora* scarica il file, ne verifica l'impronta SHA-256, si chiude e si riapre da sola (circa un minuto). Dati, impostazioni e Cartella risultati non vengono toccati. In **Impostazioni › Aggiornamenti**: versione installata, **Controlla ora** e **Torna alla versione precedente** (se l'ultimo aggiornamento dà problemi). Serve internet e la cartella dell'app non deve stare in *Programmi* (Windows non lascerebbe scrivere): va bene per esempio Documenti o il Desktop. Se una versione cambia la base Electron, l'app avvisa che serve lo zip completo.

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
- **Pubblicare un aggiornamento:** alza `version` in `desktop-app/package.json`, crea l'app (`--win dir`), poi nel ramo `aggiornamenti` metti `resources/app.asar` (rinominato es. `app-1.2.0.asar`) e `latest.json` con `versione`, `note`, `file`, `sha256`, `dimensione`, `electron`, `data`.

## 10. Cose ancora da verificare sul PC di gara

- Lettura reale del DS-300 e associazione delle corsie.
- Cartelle Windows e primo salvataggio di un PDF vero.
- Prima sincronizzazione Airtable.
- Primo aggiornamento automatico (lo script che sostituisce i file non è ancora stato provato su Windows).
- Una 24 Ore vera, con audio reale.
- La tabella delle statistiche avanzate sullo schermo piccolo (910×512): ha 12 colonne e scorre in orizzontale.

## 11. Limiti noti

- Un pilota il cui ritardo accumulato supera la durata della manche non parte: il suo distacco è sottostimato.
- Lo scarto del 30% nelle prove libere (riferimento in gara) e quello delle statistiche avanzate (migliore dello stesso pilota sulla stessa corsia) non coincidono.
