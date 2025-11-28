@echo off
echo ============================================
echo     Starting Backend + Frontend Together
echo ============================================

REM ---- START BACKEND ----
echo Starting Backend...
start cmd /k ".\venv\Scripts\activate && python -m uvicorn backend.main:app --reload --port 8000"

REM ---- START FRONTEND ----
echo Starting Frontend...
start cmd /k "npm run dev"

echo Both servers started!
pause
