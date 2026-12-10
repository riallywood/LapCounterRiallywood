@echo off
chcp 65001 >nul
where node >nul 2>nul || (echo Node.js non trovato. Installalo da https://nodejs.org & pause & exit /b 1)
call npm install || (pause & exit /b 1)
call npm start
