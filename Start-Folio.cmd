@echo off
setlocal
cd /d "%~dp0"
if not exist ".env" (
 echo Copy the .env file from your working Folio-V3.1 folder next to main.py.
 echo Do not use .env.example as your credentials.
 pause
 exit /b 1
)
if not exist "dist\index.html" (
 echo The frontend build is missing. Run npm ci then npm run build in this folder.
 pause
 exit /b 1
)
if not exist ".venv\Scripts\python.exe" (
 echo Creating a private Python environment for Folio...
 py -3.12 -m venv .venv || goto failed
)
if not exist ".venv\folio-installed" (
 echo Installing dependencies. Internet is required.
 ".venv\Scripts\python.exe" -m pip install -r requirements.txt || goto failed
 echo installed > ".venv\folio-installed"
)
echo Once application startup is complete, open http://127.0.0.1:8000
echo Press Ctrl+C to stop.
".venv\Scripts\python.exe" -m uvicorn main:app --host 127.0.0.1 --port 8000
if errorlevel 1 goto failed
exit /b 0
:failed
echo Check Python 3.12, your .env file, internet access and port 8000.
echo See README.md for manual startup and troubleshooting.
pause
exit /b 1
