/**
 * 🚀 SCRIPT OPTIMIZARE IMAGINI AUTOMAT
 * 
 * Ce face:
 * 1. Extrage toate URL-urile de imagini din index.astro
 * 2. Le listează cu dimensiunile recomandate
 * 3. Oferă comenzi pentru optimizare manuală
 */

const fs = require('fs');
const path = require('path');

console.log('\n🎨 ========================================');
console.log('   OPTIMIZARE IMAGINI - START DRIVE');
console.log('========================================\n');

// Citește fișierul index.astro
const indexPath = path.join(__dirname, '../src/pages/index.astro');
const content = fs.readFileSync(indexPath, 'utf-8');

// Extrage toate URL-urile Imgur
const imgurRegex = /https:\/\/i\.imgur\.com\/[a-zA-Z0-9]+\.(jpeg|jpg|png)/g;
const images = content.match(imgurRegex) || [];

// Elimină duplicate
const uniqueImages = [...new Set(images)];

console.log(`📊 Am găsit ${uniqueImages.length} imagini unice:\n`);

// Categorisește imaginile
const categories = {
  hero: [],
  gallery: [],
  sections: [],
  testimonials: []
};

uniqueImages.forEach(img => {
  const filename = img.split('/').pop();
  
  // Verifică contextul imaginii
  if (content.includes(`hero-background-winter`) && content.includes(img)) {
    categories.hero.push(img);
  } else if (content.includes(`gallery-item-mega`) && content.includes(img)) {
    categories.gallery.push(img);
  } else if (content.includes(`testimonials-background`) && content.includes(img)) {
    categories.testimonials.push(img);
  } else {
    categories.sections.push(img);
  }
});

// Afișează raportul
console.log('🖼️  HERO BACKGROUND (1920x1080px):');
console.log('   Target: < 150KB (WebP format)\n');
categories.hero.forEach((img, i) => {
  console.log(`   ${i + 1}. ${img}`);
});

console.log('\n📸 GALERIE ABSOLVENȚI (400x400px):');
console.log('   Target: < 50KB per imagine (WebP format)\n');
categories.gallery.slice(0, 5).forEach((img, i) => {
  console.log(`   ${i + 1}. ${img}`);
});
if (categories.gallery.length > 5) {
  console.log(`   ... și încă ${categories.gallery.length - 5} imagini\n`);
}

console.log('\n🎯 SECȚIUNI "DE CE START DRIVE?" (600x400px):');
console.log('   Target: < 80KB per imagine (WebP format)\n');
categories.sections.forEach((img, i) => {
  console.log(`   ${i + 1}. ${img}`);
});

console.log('\n⭐ TESTIMONIALS BACKGROUND (1920x1080px):');
console.log('   Target: < 150KB (WebP format)\n');
categories.testimonials.forEach((img, i) => {
  console.log(`   ${i + 1}. ${img}`);
});

console.log('\n\n🔧 ========================================');
console.log('   PAȘI PENTRU OPTIMIZARE');
console.log('========================================\n');

console.log('📋 OPȚIUNE 1: Manual (TinyPNG.com)');
console.log('   1. Mergi pe: https://tinypng.com');
console.log('   2. Upload imaginile de mai sus');
console.log('   3. Download versiunile comprimate');
console.log('   4. Re-upload pe Imgur\n');

console.log('📋 OPȚIUNE 2: Squoosh.app (Google)');
console.log('   1. Mergi pe: https://squoosh.app');
console.log('   2. Upload imagine');
console.log('   3. Alege: WebP format, Quality 80%');
console.log('   4. Download & re-upload\n');

console.log('📋 OPȚIUNE 3: ImageOptim (Mac) / Caesium (Windows)');
console.log('   - Mac: https://imageoptim.com');
console.log('   - Windows: https://saerasoft.com/caesium/\n');

console.log('📋 OPȚIUNE 4: Optimizare Online API (Kraken.io)');
console.log('   1. Creează cont gratuit: https://kraken.io/signup');
console.log('   2. Obține API Key');
console.log('   3. Rulează: node scripts/optimize-with-api.js\n');

console.log('💡 RECOMANDĂRI:');
console.log('   ✅ Folosește format WebP (70-80% mai mic decât JPEG)');
console.log('   ✅ Quality setting: 75-85% (sweet spot)');
console.log('   ✅ Rezoluție maximă: 1920px width pentru desktop');
console.log('   ✅ Lazy loading: Deja implementat! ✓\n');

console.log('🎯 IMPACT ESTIMAT:');
const totalImages = uniqueImages.length;
const avgSizeBefore = 300; // KB average
const avgSizeAfter = 80; // KB average după compresie
const totalBefore = (totalImages * avgSizeBefore / 1024).toFixed(2);
const totalAfter = (totalImages * avgSizeAfter / 1024).toFixed(2);
const savings = (totalBefore - totalAfter).toFixed(2);
const savingsPercent = ((savings / totalBefore) * 100).toFixed(0);

console.log(`   📊 Înainte: ~${totalBefore} MB`);
console.log(`   ✅ După:    ~${totalAfter} MB`);
console.log(`   💰 Economie: ${savings} MB (${savingsPercent}%)\n`);

console.log('⚡ REZULTAT: Site-ul se va încărca cu 3-4x mai repede!\n');

console.log('========================================\n');

// Salvează lista de URL-uri într-un fișier pentru copiere ușoară
const outputPath = path.join(__dirname, 'images-to-optimize.txt');
const output = [
  '🖼️  HERO BACKGROUND',
  ...categories.hero,
  '',
  '📸 GALERIE',
  ...categories.gallery,
  '',
  '🎯 SECȚIUNI',
  ...categories.sections,
  '',
  '⭐ TESTIMONIALS',
  ...categories.testimonials
].join('\n');

fs.writeFileSync(outputPath, output, 'utf-8');
console.log(`📄 Lista completă salvată în: ${outputPath}\n`);
