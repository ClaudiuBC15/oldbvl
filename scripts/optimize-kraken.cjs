/**
 * 🚀 OPTIMIZARE AUTOMATĂ - Kraken.io
 */

const https = require('https');

const API_KEY = '4a2f5d36d6d4546e99db01807c259776';
const API_SECRET = '82c0d9075fb2afd1bf93060ca3d5d9a5f7bab34d';

console.log('\n🚀 OPTIMIZARE AUTOMATĂ - START DRIVE\n');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

const images = [
  'https://i.imgur.com/PBC440y.png',
  'https://i.imgur.com/a7H0dcY.jpeg',
  'https://i.imgur.com/y7rAASu.jpeg',
  'https://i.imgur.com/TNY8kty.jpeg',
  'https://i.imgur.com/GZrbulS.jpeg',
  'https://i.imgur.com/lL14tcK.jpeg',
  'https://i.imgur.com/5FAerI9.jpeg',
  'https://i.imgur.com/ZPt5cxE.jpeg',
  'https://i.imgur.com/cJRWu2Y.jpeg',
  'https://i.imgur.com/DZ3eM1s.jpeg',
  'https://i.imgur.com/JePRqEz.jpeg',
  'https://i.imgur.com/Gd0aMoy.jpeg',
  'https://i.imgur.com/uFXW8u2.jpeg',
  'https://i.imgur.com/dxsvS4U.jpeg',
  'https://i.imgur.com/miHAgHu.jpeg',
  'https://i.imgur.com/SsZQl1w.jpeg',
  'https://i.imgur.com/2bjGLbJ.jpeg',
  'https://i.imgur.com/uh1lnfM.png'
];

async function optimizeImage(url) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      auth: {
        api_key: API_KEY,
        api_secret: API_SECRET
      },
      url: url,
      wait: true,
      lossy: true,
      quality: 75,
      webp: true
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
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => {
        try {
          resolve(JSON.parse(body));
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

async function run() {
  console.log(`📊 Procesez ${images.length} imagini...\n`);
  
  let totalSaved = 0;
  let processed = 0;
  const optimizedUrls = [];
  
  for (const img of images) {
    const filename = img.split('/').pop();
    process.stdout.write(`⏳ ${filename}... `);
    
    try {
      const result = await optimizeImage(img);
      
      if (result.success) {
        const savedKB = ((result.original_size - result.kraked_size) / 1024).toFixed(2);
        const savedPercent = ((result.saved_bytes / result.original_size) * 100).toFixed(0);
        totalSaved += parseFloat(savedKB);
        processed++;
        
        console.log(`✅ -${savedKB}KB (${savedPercent}%)`);
        console.log(`   📥 DOWNLOAD: ${result.kraked_url}\n`);
        
        optimizedUrls.push({
          original: img,
          optimized: result.kraked_url,
          filename: filename,
          savedKB: savedKB
        });
      } else {
        console.log(`❌ ${result.message}\n`);
      }
      
      // Rate limit: 1 request/second
      await new Promise(resolve => setTimeout(resolve, 1100));
    } catch (err) {
      console.log(`❌ ${err.message}\n`);
    }
  }
  
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('   📊 RAPORT FINAL');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  console.log(`✅ Imagini procesate: ${processed}/${images.length}`);
  console.log(`💰 Total economisiți: ${totalSaved.toFixed(2)} KB (~${(totalSaved / 1024).toFixed(2)} MB)`);
  console.log(`⚡ Viteză îmbunătățită: ~${((totalSaved / (processed * 300)) * 100).toFixed(0)}%\n`);
  
  if (optimizedUrls.length > 0) {
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('   📥 LINK-URI OPTIMIZATE');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    optimizedUrls.forEach(item => {
      console.log(`${item.filename} (-${item.savedKB}KB):`);
      console.log(`${item.optimized}\n`);
    });
    
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('   🎯 NEXT STEPS');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    console.log('1. Download fiecare imagine optimizată (link-uri de mai sus)');
    console.log('2. Re-upload pe Imgur sau salvează în /public/images/');
    console.log('3. Update URL-urile în src/pages/index.astro\n');
  }
}

run().catch(console.error);
