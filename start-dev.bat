@echo off
echo.
echo =========================================================
echo  Platform Edukasi Literasi Politik - Development Start
echo =========================================================
echo.

echo [INFO] Starting development environment...

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python not found. Please install Python 3.12+
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js not found. Please install Node.js 18+
    pause
    exit /b 1
)

REM Check if PHP is installed
php --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] PHP not found. Please install PHP 8.4+
    pause
    exit /b 1
)

echo [INFO] All dependencies found!
echo.

REM Create log directories
if not exist "logs" mkdir logs
if not exist "pids" mkdir pids

echo [INFO] Starting ML API (Flask)...
cd ml-api
start "ML API" cmd /c "python app.py > ..\logs\ml-api.log 2>&1"
cd ..

echo [INFO] Starting Backend (Laravel)...
cd backend
start "Backend" cmd /c "php artisan serve --port=8000 > ..\logs\backend.log 2>&1"
cd ..

echo [INFO] Starting Frontend (Next.js)...
cd frontend
start "Frontend" cmd /c "npm run dev > ..\logs\frontend.log 2>&1"
cd ..

echo.
echo [SUCCESS] All services are starting...
echo.
echo Service URLs:
echo   Frontend: http://localhost:3000
echo   Backend:  http://localhost:8000
echo   ML API:   http://localhost:5000
echo.
echo Press any key to open the application in your browser...
pause >nul

start http://localhost:3000

echo.
echo [INFO] Application opened in browser
echo [INFO] Check logs\ folder for service logs
echo [INFO] Press Ctrl+C in service windows to stop
echo.
pause
