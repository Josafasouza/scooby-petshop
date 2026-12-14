@echo off
title SCOOBY Petshop - Cloudflare Tunnel
echo =======================================================
echo 🐾 SCOOBY Produtos para PET - Iniciando Tunel Cloudflare
echo =======================================================
echo Conectando http://localhost:5000 a nuvem global da Cloudflare...
echo.
"%~dp0cloudflared.exe" tunnel --url http://localhost:5000
pause
