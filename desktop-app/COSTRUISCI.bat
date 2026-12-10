@echo off
chcp 65001 >nul
echo === Riallywood: creazione dell'eseguibile ===
where node >nul 2>nul || (echo Node.js non trovato. Installalo da https://nodejs.org ^(versione LTS^) e rilancia. & pause & exit /b 1)
call npm install || (echo Errore in npm install & pause & exit /b 1)
call npm run build:win || (echo Errore nella creazione & pause & exit /b 1)
echo.
echo FATTO. Trovi l'installer nella cartella "dist".
start "" dist
pause
