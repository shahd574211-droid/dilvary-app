#!/bin/bash

echo "🚀 Deploying Dilvary App to Vercel..."
echo

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found!"
    echo "Please run this script from the project directory."
    exit 1
fi

echo "✅ Found package.json"
echo

# Install Vercel CLI if not installed
echo "📦 Installing Vercel CLI..."
npm install -g vercel
echo

# Build the app
echo "🔨 Building the app..."
npm run build
if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    exit 1
fi
echo "✅ Build successful!"
echo

# Deploy to Vercel
echo "🌐 Deploying to Vercel..."
vercel --prod
echo

echo "🎉 Deployment complete!"
echo "Your app should be live at the URL shown above."
echo
