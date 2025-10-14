@echo off
echo 🚀 Dilvary App - Simple Deployment
echo ================================
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo ❌ Error: package.json not found!
    echo Please run this script from the project directory.
    pause
    exit /b 1
)

echo ✅ Project found!
echo.

REM Build the app
echo 🔨 Building the app...
call npm run build
if %errorlevel% neq 0 (
    echo ❌ Build failed!
    pause
    exit /b 1
)
echo ✅ Build successful!
echo.

echo 📁 Your app is ready for deployment!
echo.
echo 🌐 Deployment Options:
echo 1. Vercel: https://vercel.com
echo 2. Netlify: https://netlify.com
echo 3. GitHub Pages: Upload to GitHub
echo.

echo 📋 Steps:
echo 1. Go to one of the websites above
echo 2. Sign up/Login
echo 3. Upload this entire folder
echo 4. Click Deploy
echo.

echo 🎉 Your app will be live in minutes!
echo.
pause
