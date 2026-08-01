@echo off
echo Kairos AI baslatiliyor...
start "Kairos Backend" cmd /k "cd /d "%~dp0backend" && venv\Scripts\python.exe -m uvicorn main:app --reload"
start "Kairos Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"
echo.
echo Backend : http://localhost:8000
echo Frontend : http://localhost:5173
echo Swagger  : http://localhost:8000/docs
