@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Zapusk igry...
node server.js
pause
