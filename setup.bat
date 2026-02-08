@echo off
REM Complete setup script for AI Meme Guesser (Windows)

echo 🚀 AI Meme Guesser - Setup Script
echo ==================================

REM Check Node.js
echo Checking Node.js...
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 16+.
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('node -v') do echo ✓ Node.js %%i found

REM Check Docker (optional)
docker -v >nul 2>&1
if %errorlevel% equ 0 (
    for /f "tokens=*" %%i in ('docker -v') do echo ✓ %%i found
    set USE_DOCKER=true
) else (
    echo ⚠️  Docker not found. Manual setup will be required.
    set USE_DOCKER=false
)

REM Install dependencies
echo.
echo Installing dependencies...
call npm install

REM Create .env files if they don't exist
echo.
echo Setting up environment files...
if not exist "backend\.env" (
    copy backend\.env.example backend\.env
    echo ✓ Created backend\.env
)

if not exist "frontend\.env" (
    copy frontend\.env.example frontend\.env
    echo ✓ Created frontend\.env
)

if not exist "ml-engine\.env" (
    copy ml-engine\.env.example ml-engine\.env
    echo ✓ Created ml-engine\.env
)

if "%USE_DOCKER%"=="true" (
    echo.
    echo Starting Docker services...
    call npm run docker:up
    
    echo.
    echo ✓ Setup complete!
    echo.
    echo Services running:
    echo   Frontend: http://localhost:3000
    echo   Backend:  http://localhost:5000
    echo   ML Engine: http://localhost:5001
    echo.
) else (
    echo.
    echo Installing service dependencies...
    
    cd frontend
    call npm install
    cd ..
    
    cd backend
    call npm install
    cd ..
    
    cd ml-engine
    call npm install
    cd ..
    
    echo.
    echo ✓ Setup complete!
    echo.
    echo To start services, open 3 command prompts and run:
    echo   Prompt 1: cd frontend ^&^& npm start
    echo   Prompt 2: cd backend ^&^& npm run dev
    echo   Prompt 3: cd ml-engine ^&^& npm run dev
    echo.
    echo Don't forget to:
    echo   1. Start MongoDB separately
    echo   2. Run 'cd backend ^&^& npm run seed' to populate database
)

echo.
echo 📚 Documentation: See README.md and QUICKSTART.md
echo 🚀 Start building!
pause
