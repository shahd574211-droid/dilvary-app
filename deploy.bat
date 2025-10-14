@echo off
echo 🚀 Deploying Dilvary App to Vercel...
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo ❌ Error: package.json not found!
    echo Please run this script from the project directory.
    pause
    exit /b 1
)

echo ✅ Found package.json
echo.

REM Install Vercel CLI if not installed
echo 📦 Installing Vercel CLI...
npm install -g vercel
echo.

REM Build the app
echo 🔨 Building the app...
npm run build
if %errorlevel% neq 0 (
    echo ❌ Build failed!
    pause
    exit /b 1
)
echo ✅ Build successful!
echo.

REM Deploy to Vercel
echo 🌐 Deploying to Vercel...
vercel --prod
echo.

echo 🎉 Deployment complete!
echo Your app should be live at the URL shown above.
echo.
pause
