const { app, BrowserWindow, ipcMain, shell, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

// Percorso per salvare configurazione e dati locali
const userDataPath = app.getPath('userData');
const configPath = path.join(userDataPath, 'config.json');
const dataPath = path.join(userDataPath, 'data');

// Assicura che la cartella data esista
if (!fs.existsSync(dataPath)) fs.mkdirSync(dataPath, { recursive: true });

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 760,
    minWidth: 800,
    minHeight: 480,
    backgroundColor: '#0a0a12',
    titleBarStyle: 'hidden',
    titleBarOverlay: {
      color: '#0a0a12',
      symbolColor: '#ffffff',
      height: 32
    },
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    show: false
  });

  mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));

  // F11: schermata intera (nasconde barra del titolo e barra delle applicazioni)
  mainWindow.webContents.on('before-input-event', (event, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') {
      mainWindow.setFullScreen(!mainWindow.isFullScreen());
      event.preventDefault();
    }
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    mainWindow.maximize();
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// ── IPC: Configurazione ────────────────────────────────────────────────────────
ipcMain.handle('config:load', () => {
  try {
    if (fs.existsSync(configPath)) {
      return JSON.parse(fs.readFileSync(configPath, 'utf8'));
    }
  } catch (e) {}
  return {};
});

ipcMain.handle('config:save', (_, config) => {
  fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
  return true;
});

// ── IPC: Dati locali (gare, tornei) ───────────────────────────────────────────
ipcMain.handle('data:save', (_, { filename, data }) => {
  const filePath = path.join(dataPath, path.basename(String(filename)));
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  return true;
});

ipcMain.handle('data:load', (_, filename) => {
  const filePath = path.join(dataPath, path.basename(String(filename)));
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
  } catch (e) {}
  return null;
});

// Elenco dei file di dati. Le gare vengono salvate con nomi tipo «gara-1795…» SENZA estensione:
// il vecchio filtro «.json» le scartava e lo Storico risultava vuoto. Ora si elencano tutti i file veri.
ipcMain.handle('data:list', () => {
  try {
    return fs.readdirSync(dataPath).filter(f => {
      try { return fs.statSync(path.join(dataPath, f)).isFile(); } catch (e) { return false; }
    });
  } catch (e) { return []; }
});

// Archivio storico visibile: una copia di ogni gara finita (un file per gara) in Cartella risultati/Archivio gare.
// Il nome contiene l'id della gara (data e ora): una gara rigiocata NON sovrascrive la precedente.
ipcMain.handle('archive:save', (_, { filename, data }) => {
  try {
    const dir = path.join(cartellaRisultati(), 'Archivio gare');
    fs.mkdirSync(dir, { recursive: true });
    const safe = String(filename || 'gara.json').replace(/[^\w\-. ]+/g, '_');
    const file = path.join(dir, safe.endsWith('.json') ? safe : safe + '.json');
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
    return { ok: true, path: file };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
});

// Elimina una gara dallo Storico: sposta il file di dati (e la copia in Archivio gare) in una sottocartella «_eliminate»
ipcMain.handle('gara:delete', (_, id) => {
  try {
    const base = path.basename(String(id || ''));
    if (!/^gara-[\w\-]+$/.test(base)) return { ok: false, error: 'id non valido' };
    let spostati = 0;
    const sposta = (dir, nomi) => {
      const dest = path.join(dir, '_eliminate'); fs.mkdirSync(dest, { recursive: true });
      for (const n of nomi) { const f = path.join(dir, n); if (fs.existsSync(f)) { fs.renameSync(f, path.join(dest, n)); spostati++; } }
    };
    sposta(dataPath, [base, base + '.json']);
    sposta(path.join(cartellaRisultati(), 'Archivio gare'), [base + '.json']);
    return { ok: spostati > 0, error: spostati ? undefined : 'file non trovato' };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
});

// ── IPC: Apri link esterno ────────────────────────────────────────────────────
ipcMain.handle('shell:openExternal', (_, url) => {
  shell.openExternal(url);
});

// ── Cartella risultati: predefinita Documenti/Riallywood/Cartella risultati, cambiabile dalle impostazioni
function cartellaRisultati() {
  try {
    const c = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    if (c && typeof c.cartellaRisultati === 'string' && c.cartellaRisultati.trim()) return c.cartellaRisultati.trim();
  } catch (e) {}
  return path.join(app.getPath('documents'), 'Riallywood', 'Cartella risultati');
}
ipcMain.handle('results:dir', () => cartellaRisultati());
ipcMain.handle('results:choose', async () => {
  const r = await dialog.showOpenDialog(mainWindow, { title: 'Scegli la cartella risultati', defaultPath: cartellaRisultati(), properties: ['openDirectory', 'createDirectory'] });
  return r.canceled || !r.filePaths.length ? null : r.filePaths[0];
});
ipcMain.handle('results:open', () => { const d = cartellaRisultati(); fs.mkdirSync(d, { recursive: true }); return shell.openPath(d); });

// ── File generico (es. Excel del Mondiale) nella Cartella risultati / sottocartella
ipcMain.handle('file:save', (_, { filename, base64, subdir }) => {
  try {
    const dir = path.join(cartellaRisultati(), String(subdir || '').replace(/[^\w\-. ]+/g, '_'));
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, String(filename || 'file.bin').replace(/[^\w\-. ]+/g, '_'));
    fs.writeFileSync(file, Buffer.from(String(base64 || ''), 'base64'));
    return { ok: true, path: file };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
});

// ── PDF: renderizza HTML in una finestra nascosta e salva nella Cartella risultati
// Sottocartelle fisse della Cartella risultati
const SOTTOCARTELLE = ['Risultati GP', 'Archivio gare', 'Prove libere', 'Database giri', 'Classifica Mondiale'];
ipcMain.handle('results:prepare', () => {
  try { const d = cartellaRisultati(); SOTTOCARTELLE.forEach(s => fs.mkdirSync(path.join(d, s), { recursive: true })); return { ok: true, path: d }; }
  catch (e) { return { ok: false, error: String(e && e.message || e) }; }
});
// Sposta un file di dati (gara/torneo di prova) in data/_eliminate: non si perde, ma l'app non lo vede più
ipcMain.handle('data:trash', (_, filename) => {
  try {
    const base = path.basename(String(filename || '')); if (!base) return { ok: false };
    const dest = path.join(dataPath, '_eliminate'); fs.mkdirSync(dest, { recursive: true });
    let n = 0; for (const f of [base, base + '.json']) { const s = path.join(dataPath, f); if (fs.existsSync(s)) { fs.renameSync(s, path.join(dest, f)); n++; } }
    return { ok: n > 0 };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
});

ipcMain.handle('pdf:save', async (_, { html, filename, json, subdir }) => {
  const win = new BrowserWindow({ show: false, webPreferences: { sandbox: true } });
  try {
    await win.loadURL('data:text/html;charset=utf-8;base64,' + Buffer.from(html, 'utf8').toString('base64'));
    const pdf = await win.webContents.printToPDF({
      pageSize: 'A4', printBackground: true, margins: { marginType: 'default' }
    });
    const sub = SOTTOCARTELLE.includes(subdir) ? subdir : 'Risultati GP';      // i PDF vanno sempre in una sottocartella
    const dir = path.join(cartellaRisultati(), sub);
    fs.mkdirSync(dir, { recursive: true });
    const safe = String(filename || 'torneo.pdf').replace(/[^\w\-. ]+/g, '_');
    const file = path.join(dir, safe);
    fs.writeFileSync(file, pdf);
    // file di dati accanto al PDF (stesso nome, estensione .json): serve alle altre applicazioni di analisi
    if (json) { try { fs.writeFileSync(file.replace(/\.pdf$/i, '') + '.json', JSON.stringify(json, null, 2)); } catch (e) {} }
    return { ok: true, path: file };
  } catch (e) {
    return { ok: false, error: String(e && e.message || e) };
  } finally {
    win.destroy();
  }
});

// ── Foto delle auto: scaricate da Airtable (campo "Foto", versione "large") in Documenti/Riallywood/Foto auto
const https = require('https');
function cartellaFoto() { return path.join(app.getPath('documents'), 'Riallywood', 'Foto auto'); }
function fotoIndexPath() { return path.join(cartellaFoto(), 'indice.json'); }
function leggiIndiceFoto() { try { return JSON.parse(fs.readFileSync(fotoIndexPath(), 'utf8')) || {}; } catch (e) { return {}; } }

function httpsGet(url, headers, redirects = 5) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: headers || {} }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirects > 0) {
        res.resume(); return resolve(httpsGet(new URL(res.headers.location, url).toString(), headers, redirects - 1));
      }
      if (res.statusCode !== 200) { let b = ''; res.on('data', d => { if (b.length < 300) b += d; }); res.on('end', () => reject(new Error('HTTP ' + res.statusCode + ' ' + b.slice(0, 200)))); return; }
      const chunks = []; res.on('data', d => chunks.push(d)); res.on('end', () => resolve(Buffer.concat(chunks)));
    });
    req.on('error', reject);
    req.setTimeout(30000, () => req.destroy(new Error('timeout')));
  });
}

ipcMain.handle('foto:dir', () => cartellaFoto());
ipcMain.handle('foto:open', () => { const d = cartellaFoto(); fs.mkdirSync(d, { recursive: true }); return shell.openPath(d); });
// mappa recordId -> URL file:// delle foto presenti sul disco
ipcMain.handle('foto:map', () => {
  const dir = cartellaFoto(), idx = leggiIndiceFoto(), map = {};
  Object.keys(idx).forEach(id => {
    const f = path.join(dir, idx[id].file);
    if (fs.existsSync(f)) map[id] = require('url').pathToFileURL(f).toString() + '?v=' + (idx[id].att || '');
  });
  return { dir, map, n: Object.keys(map).length };
});
ipcMain.handle('foto:sync', async (_, { apiKey, baseId, table, forza }) => {
  if (!apiKey) return { ok: false, errore: 'Chiave Airtable mancante (Impostazioni)' };
  if (!baseId) return { ok: false, errore: 'Base Airtable mancante (Impostazioni)' };
  const dir = cartellaFoto(); fs.mkdirSync(dir, { recursive: true });
  const idx = leggiIndiceFoto();
  const H = { Authorization: 'Bearer ' + apiKey };
  const tel = (d) => { try { mainWindow && mainWindow.webContents.send('foto:progress', d); } catch (e) {} };
  const out = { ok: true, totale: 0, conFoto: 0, scaricate: 0, giaPresenti: 0, senzaFoto: 0, errori: [] };
  try {
    // 1) elenco record con il campo Foto
    const recs = []; let offset = '';
    do {
      const url = `https://api.airtable.com/v0/${encodeURIComponent(baseId)}/${encodeURIComponent(table || 'Cars')}?pageSize=100&fields%5B%5D=Foto${offset ? '&offset=' + encodeURIComponent(offset) : ''}`;
      const j = JSON.parse((await httpsGet(url, H)).toString('utf8'));
      (j.records || []).forEach(r => recs.push(r)); offset = j.offset || '';
      tel({ fase: 'elenco', n: recs.length });
    } while (offset);
    out.totale = recs.length;
    // 2) download delle sole foto nuove o cambiate (prima foto di ogni auto, versione "large")
    const da = [];
    recs.forEach(r => {
      const a = (r.fields && r.fields.Foto && r.fields.Foto[0]) || null;
      if (!a) { out.senzaFoto++; return; }
      out.conFoto++;
      const u = (a.thumbnails && a.thumbnails.large && a.thumbnails.large.url) || a.url;
      const file = r.id + '.jpg';
      if (!forza && idx[r.id] && idx[r.id].att === a.id && fs.existsSync(path.join(dir, file))) { out.giaPresenti++; return; }
      da.push({ id: r.id, att: a.id, url: u, file });
    });
    let fatte = 0, i = 0;
    const lavoratore = async () => {
      while (i < da.length) {
        const it = da[i++];
        try {
          const buf = await httpsGet(it.url);
          fs.writeFileSync(path.join(dir, it.file), buf);
          idx[it.id] = { att: it.att, file: it.file };
          out.scaricate++;
        } catch (e) { out.errori.push(it.id + ': ' + e.message); }
        fatte++; tel({ fase: 'download', fatte, totale: da.length });
      }
    };
    await Promise.all([lavoratore(), lavoratore(), lavoratore(), lavoratore()]);
    fs.writeFileSync(fotoIndexPath(), JSON.stringify(idx));
  } catch (e) { out.ok = false; out.errore = e.message; }
  out.dir = dir;
  return out;
});

ipcMain.handle('shell:openPath', (_, p) => shell.openPath(p));

// ── SERIALE (diagnostica DS-300) ─────────────────────────────────────────────
// serialport viene caricato solo quando serve, così l'app parte anche se il modulo manca
let SerialPortLib = null;
function getSerialLib() {
  if (!SerialPortLib) SerialPortLib = require('serialport').SerialPort;
  return SerialPortLib;
}
let serialPort = null;
let serialT0 = 0;

function sendToRenderer(channel, payload) {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send(channel, payload);
}

ipcMain.handle('serial:list', async () => {
  try {
    const ports = await getSerialLib().list();
    return { ok: true, ports: ports.map(p => ({
      path: p.path, manufacturer: p.manufacturer || '', vendorId: p.vendorId || '', productId: p.productId || '', friendlyName: p.friendlyName || ''
    })) };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
});

ipcMain.handle('serial:open', async (_, opts) => {
  if (serialPort && serialPort.isOpen) return { ok: false, error: 'Porta già aperta' };
  try {
    const SerialPort = getSerialLib();
    serialPort = new SerialPort({
      path: opts.path,
      baudRate: Number(opts.baudRate) || 57600,
      dataBits: Number(opts.dataBits) || 8,
      parity: opts.parity || 'none',
      stopBits: Number(opts.stopBits) || 1,
      autoOpen: false
    });
    await new Promise((resolve, reject) => serialPort.open(err => err ? reject(err) : resolve()));
    serialT0 = Date.now();
    serialPort.on('data', buf => sendToRenderer('serial:data', { t: Date.now() - serialT0, bytes: Array.from(buf) }));
    serialPort.on('error', err => sendToRenderer('serial:status', { state: 'error', message: String(err.message || err) }));
    serialPort.on('close', () => sendToRenderer('serial:status', { state: 'closed' }));
    return { ok: true };
  } catch (e) {
    serialPort = null;
    let msg = String(e && e.message || e);
    if (/Access denied|busy|in use/i.test(msg)) msg += ' — la porta è occupata: chiudi PC Lap Counter (o altri programmi che usano la porta).';
    return { ok: false, error: msg };
  }
});

ipcMain.handle('serial:close', async () => {
  if (!serialPort) return { ok: true };
  try {
    await new Promise(resolve => serialPort.close(() => resolve()));
  } catch (e) { /* già chiusa */ }
  serialPort = null;
  return { ok: true };
});

ipcMain.handle('serial:write', async (_, bytes) => {
  if (!serialPort || !serialPort.isOpen) return { ok: false, error: 'Porta non aperta' };
  try {
    await new Promise((resolve, reject) => serialPort.write(Buffer.from(bytes), err => err ? reject(err) : resolve()));
    return { ok: true };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
});

// Salva il log della diagnostica in Documenti/Riallywood
ipcMain.handle('serial:saveLog', (_, { text, filename }) => {
  try {
    const dir = path.join(app.getPath('documents'), 'Riallywood');
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, String(filename || 'diagnostica-ds300.txt').replace(/[^\w\-. ]+/g, '_'));
    fs.writeFileSync(file, text, 'utf8');
    return { ok: true, path: file };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
});

app.on('before-quit', () => { try { if (serialPort && serialPort.isOpen) serialPort.close(); } catch (e) {} });

// ── Aggiornamento automatico ───────────────────────────────────────────────────
// Le nuove versioni stanno nel ramo «aggiornamenti» del repository GitHub: latest.json + il file app.asar.
// Si scarica il nuovo app.asar accanto a quello in uso (resources\app-nuovo.bin), si controlla l'impronta SHA-256
// e, alla chiusura dell'app, un piccolo script .cmd lo mette al posto di quello vecchio (che resta come app.asar.bak).
const ofs = require('original-fs');                                    // fs «vero»: non tratta i file .asar come cartelle
const crypto = require('crypto');
const { net } = require('electron');
const AGG_BASE = 'https://raw.githubusercontent.com/riallywood/LapCounterRiallywood/aggiornamenti/';
const aggDir = () => process.resourcesPath;
const aggAsar = () => path.join(aggDir(), 'app.asar');
const aggNuovo = () => path.join(aggDir(), 'app-nuovo.bin');
const aggBak = () => path.join(aggDir(), 'app.asar.bak');
function aggConfronta(a, b) {                                          // 1 se a > b
  const pa = String(a).split('.').map(n => parseInt(n, 10) || 0), pb = String(b).split('.').map(n => parseInt(n, 10) || 0);
  for (let i = 0; i < 3; i++) { if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) > (pb[i] || 0) ? 1 : -1; }
  return 0;
}
function aggScrivibile() {
  try { const t = path.join(aggDir(), '.prova-scrittura'); ofs.writeFileSync(t, 'x'); ofs.unlinkSync(t); return true; } catch (e) { return false; }
}
async function aggScarica(url) {
  const r = await net.fetch(url + (url.includes('?') ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' });
  if (!r.ok) throw new Error('HTTP ' + r.status + ' da ' + url);
  return Buffer.from(await r.arrayBuffer());
}
let aggPronto = null;                                                  // { versione, note } scaricato e verificato
ipcMain.handle('update:info', () => ({
  versione: app.getVersion(), electron: process.versions.electron, impacchettata: app.isPackaged,
  scrivibile: app.isPackaged ? aggScrivibile() : false, precedente: app.isPackaged && ofs.existsSync(aggBak()), pronto: aggPronto
}));
ipcMain.handle('update:check', async () => {
  try {
    const info = JSON.parse((await aggScarica(AGG_BASE + 'latest.json')).toString('utf8'));
    const nuova = aggConfronta(info.versione, app.getVersion()) > 0;
    const elOk = !info.electron || String(info.electron).split('.')[0] === String(process.versions.electron).split('.')[0];
    return { ok: true, attuale: app.getVersion(), ultima: info.versione, note: info.note || '', data: info.data || '', nuova, electronOk: elOk, impacchettata: app.isPackaged };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
});
ipcMain.handle('update:download', async () => {
  try {
    if (!app.isPackaged) return { ok: false, error: 'Aggiornamento possibile solo nell\'app installata (Riallywood.exe)' };
    if (!aggScrivibile()) return { ok: false, error: 'Non posso scrivere nella cartella dell\'app (' + aggDir() + '). Sposta la cartella Riallywood fuori da «Programmi», per esempio in Documenti.' };
    const info = JSON.parse((await aggScarica(AGG_BASE + 'latest.json')).toString('utf8'));
    if (!(aggConfronta(info.versione, app.getVersion()) > 0)) return { ok: false, error: 'Hai già l\'ultima versione (' + app.getVersion() + ')' };
    if (info.electron && String(info.electron).split('.')[0] !== String(process.versions.electron).split('.')[0]) return { ok: false, error: 'Questa versione richiede lo zip completo (cambia Electron).' };
    const buf = await aggScarica(AGG_BASE + info.file);
    const h = crypto.createHash('sha256').update(buf).digest('hex');
    if (h !== String(info.sha256).toLowerCase()) return { ok: false, error: 'File scaricato non integro (impronta SHA-256 diversa): aggiornamento annullato.' };
    if (info.dimensione && buf.length !== info.dimensione) return { ok: false, error: 'Dimensione del file diversa da quella attesa: aggiornamento annullato.' };
    ofs.writeFileSync(aggNuovo(), buf);
    aggPronto = { versione: info.versione, note: info.note || '' };
    return { ok: true, versione: info.versione };
  } catch (e) { return { ok: false, error: String(e && e.message || e) }; }
});
// script che aspetta la chiusura dell'app (pausa con «ping»: «timeout» non funziona senza console), sostituisce i file e la riapre
function aggLanciaScript(righe) {
  const exe = process.execPath, pid = process.pid;
  const cmd = path.join(app.getPath('temp'), 'riallywood-aggiorna.cmd');
  const testo = ['@echo off', 'chcp 65001 >nul', 'cd /d "' + aggDir() + '"',
    ':attesa', 'tasklist /FI "PID eq ' + pid + '" /NH 2>nul | find /I ".exe" >nul', 'if errorlevel 1 goto chiusa', 'ping -n 2 127.0.0.1 >nul', 'goto attesa', ':chiusa',
    'ping -n 2 127.0.0.1 >nul', ...righe, 'start "" "' + exe + '"', '(goto) 2>nul & del "%~f0"'].join('\r\n');
  ofs.writeFileSync(cmd, testo, 'utf8');
  const { spawn } = require('child_process');
  spawn('cmd.exe', ['/c', cmd], { detached: true, stdio: 'ignore', windowsHide: true }).unref();
  setTimeout(() => app.quit(), 300);
}
// «move» riprovato più volte: Windows può tenere bloccato il file per qualche istante dopo la chiusura
const aggMove = (da, a) => { const e = a.replace(/\W/g, ''); return ['set n=0', ':r_' + e, 'move /Y "' + da + '" "' + a + '" >nul 2>&1', 'if not errorlevel 1 goto ok_' + e,
  'set /a n+=1', 'if %n% geq 15 goto ok_' + e, 'ping -n 2 127.0.0.1 >nul', 'goto r_' + e, ':ok_' + e]; };
ipcMain.handle('update:install', () => {
  if (!app.isPackaged || !ofs.existsSync(aggNuovo())) return { ok: false, error: 'Nessun aggiornamento scaricato' };
  aggLanciaScript([...aggMove('app.asar', 'app.asar.bak'), ...aggMove('app-nuovo.bin', 'app.asar'), 'if not exist "app.asar" move /Y "app.asar.bak" "app.asar" >nul 2>&1']);   // se qualcosa va storto si rimette la versione di prima
  return { ok: true };
});
ipcMain.handle('update:rollback', () => {
  if (!app.isPackaged || !ofs.existsSync(aggBak())) return { ok: false, error: 'Nessuna versione precedente salvata' };
  aggLanciaScript([...aggMove('app.asar', 'app-scartata.bin'), ...aggMove('app.asar.bak', 'app.asar'), 'if not exist "app.asar" move /Y "app-scartata.bin" "app.asar" >nul 2>&1']);
  return { ok: true };
});
