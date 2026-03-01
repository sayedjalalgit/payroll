@echo off
REM Electron Setup Script for Payroll Generator (Windows)
REM This script converts the Next.js app to an Electron desktop application

echo ==============================================
echo   Payroll Generator - Electron Setup
echo ==============================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js 18+ from: https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js found:
node -v
echo.

REM Step 1: Backup current files
echo Step 1: Backing up current configuration...
if exist package.json (
    copy package.json package.json.backup >nul
    echo Backed up package.json
)

if exist next.config.js (
    copy next.config.js next.config.js.backup >nul
    echo Backed up next.config.js
)
echo.

REM Step 2: Replace configuration files
echo Step 2: Installing Electron configuration...

if exist package-electron.json (
    copy package-electron.json package.json >nul
    echo Updated package.json for Electron
) else (
    echo WARNING: package-electron.json not found
)

if exist next.config.electron.js (
    copy next.config.electron.js next.config.js >nul
    echo Updated next.config.js for Electron
) else (
    echo WARNING: next.config.electron.js not found
)
echo.

REM Step 3: Create necessary directories
echo Step 3: Creating required directories...
if not exist electron mkdir electron
if not exist build mkdir build
if not exist build\icons mkdir build\icons
echo Directories created
echo.

REM Step 4: Install dependencies
echo Step 4: Installing dependencies...
echo This may take several minutes...
echo.

call npm install --legacy-peer-deps

if %errorlevel% equ 0 (
    echo.
    echo Dependencies installed successfully!
) else (
    echo.
    echo ERROR: Failed to install dependencies
    echo Try running: npm install --legacy-peer-deps --force
    pause
    exit /b 1
)
echo.

REM Step 5: Create icon requirements file
echo Step 5: Icon setup...
echo.
echo IMPORTANT: You need to create application icons!
echo.
echo Required icons:
echo   1. build\icon.ico (Windows) - 256x256 pixels
echo   2. build\icon.icns (macOS) - Multiple sizes
echo   3. build\icons\*.png (Linux) - 16x16 to 512x512
echo.

echo Icon Requirements for Building Desktop App > build\ICONS_NEEDED.txt
echo =========================================== >> build\ICONS_NEEDED.txt
echo. >> build\ICONS_NEEDED.txt
echo Before running the build command, you need to create: >> build\ICONS_NEEDED.txt
echo. >> build\ICONS_NEEDED.txt
echo Windows: >> build\ICONS_NEEDED.txt
echo   - build\icon.ico (256x256 pixels, .ico format) >> build\ICONS_NEEDED.txt
echo. >> build\ICONS_NEEDED.txt
echo macOS: >> build\ICONS_NEEDED.txt
echo   - build\icon.icns (multiple sizes, .icns format) >> build\ICONS_NEEDED.txt
echo. >> build\ICONS_NEEDED.txt
echo Linux: >> build\ICONS_NEEDED.txt
echo   - build\icons\16x16.png >> build\ICONS_NEEDED.txt
echo   - build\icons\32x32.png >> build\ICONS_NEEDED.txt
echo   - build\icons\48x48.png >> build\ICONS_NEEDED.txt
echo   - build\icons\256x256.png >> build\ICONS_NEEDED.txt
echo. >> build\ICONS_NEEDED.txt
echo Tools to create icons: >> build\ICONS_NEEDED.txt
echo   - icon-gen: npm install -g icon-gen >> build\ICONS_NEEDED.txt
echo   - Online: https://iconverticons.com/online/ >> build\ICONS_NEEDED.txt

echo Created icon requirements file
echo.

REM Step 6: Verify electron files
echo Step 6: Verifying Electron files...
if not exist electron\main.js (
    echo ERROR: electron\main.js not found
    echo Please ensure all Electron files are in the project directory.
    pause
    exit /b 1
)

if not exist electron\preload.js (
    echo ERROR: electron\preload.js not found
    echo Please ensure all Electron files are in the project directory.
    pause
    exit /b 1
)

echo All Electron files present
echo.

REM Setup complete
echo ==============================================
echo   Setup Complete!
echo ==============================================
echo.
echo Next steps:
echo.
echo 1. Development Mode:
echo    npm run electron:dev
echo    (This will open your app in a desktop window)
echo.
echo 2. Create Icons (before building):
echo    - Read: build\ICONS_NEEDED.txt
echo    - Create icons for your platform
echo.
echo 3. Build Desktop App:
echo    - Windows: npm run electron:build:win
echo    - macOS:   npm run electron:build:mac
echo    - Linux:   npm run electron:build:linux
echo.
echo 4. Output Location:
echo    - Built apps will be in the 'dist' folder
echo.
echo For detailed instructions, see ELECTRON_GUIDE.md
echo.
echo Happy building!
echo.
pause
