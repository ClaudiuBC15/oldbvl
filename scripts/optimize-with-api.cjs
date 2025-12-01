/**
 * 🚀 OPTIMIZARE AUTOMATĂ CU KRAKEN.IO API
 * 
 * SETUP:
 * 1. Creează cont gratuit: https://kraken.io/signup (500MB/lună gratis)
 * 2. Obține API Key + Secret din Dashboard
 * 3. Setează în .env:
 *    KRAKEN_API_KEY=your_key
 *    KRAKEN_API_SECRET=your_secret
 * 4. Rulează: node scripts/optimize-with-api.js
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

console.log('\n🚀 ========================================');
console.log('   OPTIMIZARE AUTOMATĂ CU KRAKEN.IO');
console.log('========================================\n');

// Verifică dacă există API keys
if (!process.env.KRAKEN_API_KEY || !process.env.KRAKEN_API_SECRET) {
  console.log('❌ EROARE: API Keys lipsesc!\n');
  console.log('📋 Pași necesari:');
  console.log('   1. Creează cont GRATUIT: https://kraken.io/signup');
  console.log('   2. Obține API Key din: https://kraken.io/account/api-credentials');
  console.log('   3. Adaugă în .env:');
  console.log('      KRAKEN_API_KEY=your_key_here');
  console.log('      KRAKEN_API_SECRET=your_secret_here\n');
  console.log('💡 Plan GRATUIT: 500MB/lună (suficient pentru ~200 imagini)\n');
  process.exit(1);
}

// Lista de imagini de optimizat
const images = [
  { url: 'https://i.imgur.com/PBC440y.png', type: 'hero', target: 150 },
  { url: 'https://i.imgur.com/a7H0dcY.jpeg', type: 'gallery', target: 50 },
  { url: 'https://i.imgur.com/y7rAASu.jpeg', type: 'gallery', target: 50 },
  { url: 'https://i.imgur.com/TNY8kty.jpeg', type: 'gallery', target: 50 },
  { url: 'https://i.imgur.com/GZrbulS.jpeg', type: 'gallery', target: 50 },
  { url: 'https://i.imgur.com/lL14tcK.jpeg', type: 'gallery', target: 50 },
  { url: 'https://i.imgur.com/5FAerI9.jpeg', type: 'gallery', target: 50 },
  { url: 'https://i.imgur.com/ZPt5cxE.jpeg', type: 'gallery', target: 50 },
  { url: 'https://i.imgur.com/cJRWu2Y.jpeg', type: 'gallery', target: 50 },
  { url: 'https://i.imgur.com/DZ3eM1s.jpeg', type: 'gallery', target: 50 },
  { url: 'https://i.imgur.com/JePRqEz.jpeg', type: 'gallery', target: 50 },
  { url: 'https://i.imgur.com/Gd0aMoy.jpeg', type: 'gallery', target: 50 },
  { url: 'https://i.imgur.com/uFXW8u2.jpeg', type: 'gallery', target: 50 },
  { url: 'https://i.imgur.com/dxsvS4U.jpeg', type: 'section', target: 80 },
  { url: 'https://i.imgur.com/miHAgHu.jpeg', type: 'section', target: 80 },
  { url: 'https://i.imgur.com/SsZQl1w.jpeg', type: 'section', target: 80 },
  { url: 'https://i.imgur.com/2bjGLbJ.jpeg', type: 'section', target: 80 },
  { url: 'https://i.imgur.com/uh1lnfM.png', type: 'testimonials', target: 150 }
];

/**
 * Optimizează o imagine folosind Kraken.io API
 */
async function optimizeImage(imageUrl, targetKB) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      auth: {
        api_key: process.env.KRAKEN_API_KEY,
        api_secret: process.env.KRAKEN_API_SECRET
      },
      url: imageUrl,
      wait: true,
      lossy: true,
      quality: 80,
      webp: true,
      resize: {
        width: imageUrl.includes('PBC440y') || imageUrl.includes('uh1lnfM') ? 1920 : 
               imageUrl.includes('dxsvS4U') || imageUrl.includes('miHAgHu') ? 600 : 400
      }
    });

    const options = {
      hostname: 'api.kraken.io',
      port: 443,
      path: '/v1/url',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
      }
    };

    const req = https.request(options, (res) => {
      let body = '';
      
      res.on('data', (chunk) => {
        body += chunk;
      });

      res.on('end', () => {
        try {
          const result = JSON.parse(body);
          resolve(result);
        } catch (err) {
          reject(err);
        }
      });
    });

    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

/**
 * Rulează optimizarea pentru toate imaginile
 */
async function optimizeAll() {
  console.log(`📊 Total imagini de optimizat: ${images.length}\n`);
  
  let totalSaved = 0;
  let processed = 0;
  
  for (const img of images) {
    try {
      process.stdout.write(`⏳ Procesez: ${img.url.split('/').pop()}... `);
      
      const result = await optimizeImage(img.url, img.target);
      
      if (result.success) {
        const savedKB = ((result.original_size - result.kraked_size) / 1024).toFixed(2);
        const savedPercent = result.saved_bytes / result.original_size * 100;
        totalSaved += parseFloat(savedKB);
        processed++;
        
        console.log(`✅ ${savedKB}KB economisiți (${savedPercent.toFixed(0)}%)`);
        console.log(`   📥 Download: ${result.kraked_url}\n`);
        
        // Așteaptă 1 secundă între requests (API rate limit)
        await new Promise(resolve => setTimeout(resolve, 1000));
      } else {
        console.log(`❌ Eroare: ${result.message}\n`);
      }
    } catch (err) {
      console.log(`❌ Eroare: ${err.message}\n`);
    }
  }
  
  console.log('\n========================================');
  console.log('   RAPORT FINAL');
  console.log('========================================\n');
  console.log(`✅ Imagini procesate: ${processed}/${images.length}`);
  console.log(`💰 Total economisiți: ${totalSaved.toFixed(2)} KB (~${(totalSaved / 1024).toFixed(2)} MB)`);
  console.log(`⚡ Îmbunătățire viteză: ~${((totalSaved / (images.length * 300)) * 100).toFixed(0)}%\n`);
  console.log('📥 NEXT STEPS:');
  console.log('   1. Download imaginile optimizate (link-uri de mai sus)');
  console.log('   2. Re-upload pe Imgur sau salvează local în /public/images/');
  console.log('   3. Update URL-urile în index.astro\n');
}

// Rulează scriptul
optimizeAll().catch(console.error);
