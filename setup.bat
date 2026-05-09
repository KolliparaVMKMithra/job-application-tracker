@echo off
REM Job Application Tracker - Windows Setup Script
REM This script automates the installation and setup process

echo.
echo ╔════════════════════════════════════════════╗
echo ║  Job Application Tracker - Windows Setup   ║
echo ╚════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
echo [Step 1/4] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ✗ Node.js is not installed
    echo.
    echo Please download and install Node.js from: https://nodejs.org/
    echo Make sure to restart PowerShell/Command Prompt after installation
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✓ Node.js installed: %NODE_VERSION%
echo.

REM Check npm
echo [Step 2/4] Checking npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ✗ npm is not installed properly
    pause
    exit /b 1
)
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo ✓ npm installed: %NPM_VERSION%
echo.

REM Install dependencies
echo [Step 3/4] Installing dependencies...
echo This may take a few minutes...
call npm install
if %errorlevel% neq 0 (
    echo ✗ Failed to install dependencies
    echo.
    echo Troubleshooting:
    echo - Clear npm cache: npm cache clean --force
    echo - Delete node_modules: rmdir /s /q node_modules
    echo - Try again: npm install
    pause
    exit /b 1
)
echo ✓ Dependencies installed successfully
echo.

REM Start development server
echo [Step 4/4] Starting development server...
echo.
echo ╔════════════════════════════════════════════╗
echo ║  Setup Complete! Starting development...   ║
echo ╚════════════════════════════════════════════╝
echo.
echo The app will open automatically in your browser
echo Press Ctrl+C to stop the server
echo.
timeout /t 2 /nobreak

call npm run dev

pause
