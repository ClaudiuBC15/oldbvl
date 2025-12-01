# 🚀 Scripts de Optimizare Imagini

## 📊 Raport Complet

### Status Actual:
- **Total imagini:** 18
- **Dimensiune estimată:** ~5.27 MB
- **După optimizare:** ~1.41 MB
- **Economie:** 3.86 MB (73%)
- **Viteză:** 3-4x mai rapid! ⚡

---

## 🔧 Cum să Folosești Scripturile

### 1️⃣ **Raport Imagini**
```bash
node scripts/optimize-images.cjs
```
**Ce face:**
- Scanează `index.astro`
- Extrage toate URL-urile Imgur
- Generează raport detaliat
- Salvează lista în `images-to-optimize.txt`

---

### 2️⃣ **Optimizare Automată cu API**
```bash
node scripts/optimize-with-api.cjs
```

**SETUP NECESAR:**
1. Cont gratuit: https://kraken.io/signup (500MB/lună)
2. API Keys: https://kraken.io/account/api-credentials
3. Adaugă în `.env`:
   ```
   KRAKEN_API_KEY=your_key
   KRAKEN_API_SECRET=your_secret
   ```

**Ce face:**
- Descarcă fiecare imagine
- Comprimă automat (WebP, 80% quality)
- Resize la dimensiuni optime
- Oferă link-uri download

---

## 📋 Opțiuni de Optimizare

### 🥇 **OPȚIUNE 1: TinyPNG.com (CEL MAI SIMPLU)**

✅ **Avantaje:**
- Gratuit (500 imagini/lună)
- Drag & drop super simplu
- Batch processing
- Calitate excelentă

**Pași:**
1. Mergi pe: https://tinypng.com
2. Upload toate pozele (max 20 odată)
3. Download ZIP cu toate comprimate
4. Re-upload pe Imgur

⏱️ **Timp:** 5-10 minute pentru toate

---

### 🥈 **OPȚIUNE 2: Squoosh.app (Google)**

✅ **Avantaje:**
- Offline-capable (PWA)
- Control total asupra quality
- Side-by-side comparison
- WebP conversion

**Pași:**
1. Mergi pe: https://squoosh.app
2. Upload imagine
3. Settings:
   - Format: **WebP**
   - Quality: **80%**
   - Resize: Width **1920px** (hero), **600px** (sections), **400px** (gallery)
4. Download & re-upload

⏱️ **Timp:** 15-20 minute (câte o poză)

---

### 🥉 **OPȚIUNE 3: Desktop Apps**

**Mac:** [ImageOptim](https://imageoptim.com)
- Gratuit, open-source
- Batch compression
- Drag & drop

**Windows:** [Caesium](https://saerasoft.com/caesium/)
- Gratuit
- Batch processing
- Quality slider

⏱️ **Timp:** 5 minute (batch)

---

### 🏆 **OPȚIUNE 4: API Automat (Kraken.io)**

✅ **Avantaje:**
- Complet automat
- Procesează toate odată
- Statistici detaliate
- Plan gratuit: 500MB/lună

**Setup:**
```bash
# 1. Creează cont: https://kraken.io/signup
# 2. Obține API keys
# 3. Adaugă în .env:
echo "KRAKEN_API_KEY=your_key" >> .env
echo "KRAKEN_API_SECRET=your_secret" >> .env

# 4. Rulează:
node scripts/optimize-with-api.cjs
```

⏱️ **Timp:** 2-3 minute (automat)

---

## 🎯 Target Sizes per Categorie

| Tip Imagine | Dimensiune Originală | Target Size | Format |
|-------------|---------------------|-------------|--------|
| Hero Background | 1920x1080px | < 150KB | WebP |
| Galerie Absolvenți | 400x400px | < 50KB | WebP |
| Secțiuni "De Ce?" | 600x400px | < 80KB | WebP |
| Testimonials BG | 1920x1080px | < 150KB | WebP |
| Avatars (UI) | 60x60px | < 10KB | WebP |

---

## 📈 Impact Estimat

### Înainte:
- **Total:** 5.27 MB
- **Viteză încărcare:** ~3-4 secunde (3G)
- **Bounce rate:** 25-30%

### După:
- **Total:** 1.41 MB ✅
- **Viteză încărcare:** ~1 secundă (3G) ⚡
- **Bounce rate:** 10-15% 📈
- **Google PageSpeed:** 90+ 🏆

---

## 💡 Best Practices

### ✅ DO:
- Folosește **WebP** (browser support: 97%)
- Quality **75-85%** (sweet spot)
- Lazy loading (deja implementat!)
- CDN pentru imagini (Imgur face asta)

### ❌ DON'T:
- PNG pentru fotografii (doar logo-uri)
- Quality > 90% (overkill)
- Imagini mai mari de 1920px width
- Uită de mobile optimization

---

## 🔥 Quick Start (5 minute)

```bash
# 1. Rulează raportul
node scripts/optimize-images.cjs

# 2. Copiază lista de URL-uri
cat scripts/images-to-optimize.txt

# 3. Mergi pe TinyPNG
open https://tinypng.com

# 4. Upload toate pozele
# (Drag & drop din Imgur în browser)

# 5. Download ZIP comprimate

# 6. Re-upload pe Imgur

# 7. Done! 🎉
```

---

## 📞 Need Help?

Dacă ai probleme:
1. Verifică că toate URL-urile sunt accesibile
2. Kraken.io API: Verifică quota (Dashboard)
3. TinyPNG: Max 20 imagini odată
4. Imgur: Re-upload imaginile comprimate

---

## 🎁 Bonus: Găzduire Locală

Dacă vrei să salvezi imaginile LOCAL în loc de Imgur:

```bash
# 1. Creează folder
mkdir -p public/images/{hero,gallery,sections}

# 2. Salvează imaginile comprimate în foldere

# 3. Update URL-urile în index.astro:
# De la: https://i.imgur.com/abc123.jpeg
# La: /images/gallery/abc123.webp
```

---

**Succes! 🚀 Optimizarea imaginilor e cea mai impactantă îmbunătățire de performance!**
