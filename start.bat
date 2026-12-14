@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Typing Arena
set OPEN_BROWSER=1
echo Zapusk igry...
node server.js
pause
