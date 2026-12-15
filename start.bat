@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Typing Arena
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo   Ne naiden Node.js. Ustanovite ego s https://nodejs.org ^(knopka LTS^), potom zapustite etot fajl snova.
  echo   Node.js not found. Install it from https://nodejs.org ^(LTS^), then run this file again.
  start "" https://nodejs.org
  pause
  exit /b
)
set OPEN_BROWSER=1
echo Zapusk igry...
node server.js
pause
