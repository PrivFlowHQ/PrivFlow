@echo off
REM Privflow Developer Onboarding Script (Windows)
REM This script sets up your development environment automatically

echo ================================================================
echo.
echo                Welcome to Privflow! 🌊
echo.
echo   Mission: Transform everyday data into clarity, control,
echo            confidence, and empowerment through AI
echo.
echo ================================================================
echo.
echo This script will set up your development environment.
echo Estimated time: 5-10 minutes
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first:
    echo    https://nodejs.org/
    exit /b 1
)

echo ✅ Node.js detected
node --version
echo.

REM Check npm
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm is not installed
    exit /b 1
)

echo ✅ npm detected
npm --version
echo.

REM Step 1: Install JavaScript dependencies
echo 📦 Step 1/3: Installing JavaScript dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install npm dependencies
    exit /b 1
)
echo ✅ JavaScript dependencies installed
echo.

REM Step 2: Run validation checks
echo 🔍 Step 2/3: Running validation checks...
call npm run type-check
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  TypeScript validation found issues (will continue...)
) else (
    echo ✅ TypeScript validation passed
)

call npm run lint
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  Linting found issues (will auto-fix...)
    call npm run lint:fix
) else (
    echo ✅ Linting passed
)

echo.

REM Step 3: Run tests
echo 🧪 Step 3/3: Running tests...
call npm test -- --passWithNoTests
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  Some tests failed. This is okay for initial setup.
) else (
    echo ✅ All tests passed
)
echo.

REM Print next steps
echo ================================================================
echo.
echo                   🎉 Setup Complete! 🎉
echo.
echo ================================================================
echo.
echo 📚 Next Steps:
echo.
echo 1. Read the mission and Phase 1 goals:
echo    type docs\ONBOARDING.md
echo.
echo 2. Check current progress:
echo    type docs\PHASE1_PROGRESS.md
echo.
echo 3. Review development workflow:
echo    type DEVELOPMENT.md
echo.
echo 4. Start development server:
echo    npm start
echo.
echo 5. Run on Android (in another terminal):
echo    npm run android
echo.
echo 6. Before committing any changes:
echo    npm run validate
echo.
echo 📖 Key Documentation:
echo    - README.md           - Project overview and mission
echo    - docs\ONBOARDING.md  - New developer guide
echo    - DEVELOPMENT.md      - Development workflow
echo    - docs\ROLLOUT_PLAN.md - Product roadmap
echo.
echo 💬 Questions? Check GitHub Issues or reach out to the team!
echo.
echo Happy coding! 🚀
