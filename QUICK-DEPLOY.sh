#!/bin/bash
set -e

echo "🚀 START DRIVE SUCEAVA - Quick Deploy Script"
echo "============================================="
echo ""

# Check if logged in to Cloudflare
echo "📋 Pasul 1: Verificare autentificare Cloudflare..."
if ! npx wrangler whoami > /dev/null 2>&1; then
    echo "❌ Nu ești autentificat la Cloudflare!"
    echo "🔑 Rulează: npx wrangler login"
    exit 1
fi
echo "✅ Autentificat la Cloudflare"
echo ""

# Build
echo "🔨 Pasul 2: Build proiect..."
npm run build
echo "✅ Build complet"
echo ""

# Deploy
echo "🚀 Pasul 3: Deploy pe Cloudflare Pages..."
npx wrangler pages deploy dist --project-name=start-drive-suceava
echo ""
echo "✅ DEPLOY COMPLET!"
echo "🌐 Verifică site-ul la URL-ul afișat mai sus"
