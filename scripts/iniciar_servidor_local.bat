@echo off
chcp 65001 >nul
cd /d "%~dp0.."

echo ============================================================
echo   O MISTERIO DO LIXO ELETRONICO - SERVIDOR LOCAL OFFLINE (PWA)
echo ============================================================
echo.
echo Acesse no computador: http://localhost:8080
echo.
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /R /C:"IPv4"') do (
  for /f "tokens=* delims= " %%b in ("%%a") do (
    echo Para acessar no celular/tablet (mesmo Wi-Fi): http://%%b:8080
  )
)
echo.
echo Mantenha esta janela aberta durante a aula.
echo Pressione Ctrl+C para encerrar quando terminar.
echo.

python -m http.server 8080
pause
