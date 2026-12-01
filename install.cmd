@echo off
chcp 65001 >nul
title Antigravity-i18n Installer
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0install.ps1" %*
echo.
pause
