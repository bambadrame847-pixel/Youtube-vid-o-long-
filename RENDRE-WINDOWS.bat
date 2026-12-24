@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul || (echo Installez d abord Node.js LTS depuis nodejs.org, puis relancez ce fichier. & pause & exit /b 1)
if not exist node_modules\ffmpeg-static call npm install
node rendre.mjs
pause
