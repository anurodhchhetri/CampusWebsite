@echo off
title Pulchowk Connect (Node.js)
cd /d "%~dp0"

where node >nul 2>nul
if %errorlevel%==0 (
    echo Starting Pulchowk Connect with Node.js on http://localhost:3000 ...
    start "" http://localhost:3000
    node server.js
) else (
    echo Node.js is not installed on this PC yet.
    echo Install Node.js LTS from https://nodejs.org/ or run:
    echo   winget install OpenJS.NodeJS.LTS
    pause
)
