# Riallywood Lap Counter

App desktop (Electron) per gestire le gare dell'autopista Scalextric a 4 corsie, con lettura del contagiri DS-300.

- **Manuale:** [ISTRUZIONI.md](ISTRUZIONI.md). È anche dentro l'app, menu laterale → *Istruzioni*.
- **Provare:** `cd desktop-app && npm install && npm start`, oppure `desktop-app/PROVA-SENZA-INSTALLARE.bat` su Windows.
- **Installer Windows:** `desktop-app/COSTRUISCI.bat`.
- **Versione a file singolo:** `Riallywood.html` (si apre nel browser, senza DS-300).
- Interfaccia: `desktop-app/src/renderer/index.html`.

Dopo aver modificato `ISTRUZIONI.md`: `python3 tools/embed_istruzioni.py`.

Non mettere mai chiavi Airtable nel repository.
