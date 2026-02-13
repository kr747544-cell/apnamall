@echo off
echo ==================================
echo Apna Kishan Mall - Auto Start Server
echo ==================================
echo.

REM Navigate to project directory
echo 📁 Navigating to project directory...
cd /d "e:\apnaproject\apna_kishan_mall"
if %errorlevel% neq 0 (
    echo ❌ Failed to navigate to project directory
    echo Current directory: %CD%
    pause
    exit /b 1
)
echo ✅ In project directory: %CD%
echo.

REM Check if Python is available
echo 🐍 Checking Python installation...
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is not installed or not in PATH
    pause
    exit /b 1
)
python --version
echo ✅ Python found
echo.

REM Check if virtual environment exists
if not exist "venv\Scripts\activate.bat" (
    echo ❌ Virtual environment not found. Creating one...
    python -m venv venv
    if %errorlevel% neq 0 (
        echo ❌ Failed to create virtual environment
        pause
        exit /b 1
    )
    echo ✅ Virtual environment created!
    echo.
) else (
    echo ✅ Virtual environment exists
    echo.
)

REM Activate virtual environment
echo 🔧 Activating virtual environment...
call venv\Scripts\activate.bat
if %errorlevel% neq 0 (
    echo ❌ Failed to activate virtual environment
    pause
    exit /b 1
)
echo ✅ Virtual environment activated!
echo.

REM Check if Django is installed
echo 📦 Checking Django installation...
python -c "import django" >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Django not found. Installing dependencies...
    if exist "requirements.txt" (
        pip install -r requirements.txt
        if %errorlevel% neq 0 (
            echo ❌ Failed to install dependencies
            pause
            exit /b 1
        )
        echo ✅ Dependencies installed!
    ) else (
        echo ❌ requirements.txt not found, installing Django manually...
        pip install django
        if %errorlevel% neq 0 (
            echo ❌ Failed to install Django
            pause
            exit /b 1
        )
    )
) else (
    echo ✅ Django is installed
)
echo.

REM Check if manage.py exists
if not exist "manage.py" (
    echo ❌ manage.py not found in current directory
    echo Current directory contents:
    dir /b
    pause
    exit /b 1
)

REM Start the server and open browser
echo 🚀 Starting Django server...
echo.
echo ==================================
echo Server is starting at:
echo   Website: http://127.0.0.1:8000/
echo   Admin:   http://127.0.0.1:8000/admin/
echo ==================================
echo.
echo Press Ctrl+C to stop the server
echo.

REM Try multiple browser opening methods
echo 🌐 Opening browser...

echo Method 1: start command
start http://127.0.0.1:8000/
timeout /t 2 /nobreak >nul

echo Method 2: rundll32
rundll32 url.dll,FileProtocolHandler http://127.0.0.1:8000/
timeout /t 1 /nobreak >nul

echo Method 3: PowerShell
powershell -Command "Start-Process 'http://127.0.0.1:8000/'" 2>nul

echo All browser opening methods attempted!
echo.

REM Start server
python manage.py runserver

pause
