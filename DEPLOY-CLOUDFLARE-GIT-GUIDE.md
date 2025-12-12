# 🚀 Ghid Deploy Cloudflare + Conectare Git

## ✅ BACKUP CREAT
Backup-ul complet este salvat în: `backup-complete-20251201_104933.tar.gz`

---

## 📦 OPȚIUNE 1: Deploy Manual pe Cloudflare Pages

### Pasul 1: Build Local
```bash
npm run build
```

### Pasul 2: Deploy cu Wrangler
```bash
# Autentificare (doar prima dată)
npx wrangler login

# Deploy
npx wrangler pages deploy dist --project-name=start-drive-suceava
```

---

## 🔗 OPȚIUNE 2: Conectare la Git + Auto-Deploy (RECOMANDAT)

### Pasul 1: Creează Repository pe GitHub

1. Mergi pe https://github.com/new
2. Numele: `start-drive-suceava`
3. Setează ca **Private** (recomandat)
4. **NU** bifa "Initialize with README"
5. Click **Create repository**

### Pasul 2: Inițializează Git Local

```bash
# Mergi în folderul proiectului
cd /app

# Inițializează Git (dacă nu e deja)
git init

# Adaugă toate fișierele
git add .

# Commit inițial
git commit -m "Initial commit - Start Drive Suceava"

# Conectează la GitHub (înlocuiește USERNAME cu username-ul tău)
git remote add origin https://github.com/USERNAME/start-drive-suceava.git

# Push pe GitHub
git branch -M main
git push -u origin main
```

### Pasul 3: Conectează Cloudflare Pages la Git

1. Mergi pe https://dash.cloudflare.com
2. Click **Workers & Pages** → **Create**
3. Tab **Pages** → **Connect to Git**
4. Selectează repository-ul **start-drive-suceava**
5. Setări build:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
6. Click **Save and Deploy**

### Pasul 4: Configurează Variabilele de Mediu

În Cloudflare Dashboard:
1. Pages → **start-drive-suceava** → **Settings** → **Environment variables**
2. Adaugă toate variabilele din `.env`:

```
WEBFLOW_CMS_SITE_API_TOKEN=<valoarea din .env>
WEBFLOW_SITE_API_TOKEN=<valoarea din .env>
WEBFLOW_API_HOST=<valoarea din .env>
KRAKEN_API_KEY=<valoarea din .env>
KRAKEN_API_SECRET=<valoarea din .env>
```

---

## 🔄 Workflow După Conectare

### Orice modificare viitoare:
```bash
git add .
git commit -m "Descrierea modificării"
git push
```

✅ **Cloudflare va face deploy automat!**

---

## 🆘 Troubleshooting

### Eroare "Permission denied"
```bash
# Autentificare GitHub cu token
git remote set-url origin https://TOKEN@github.com/USERNAME/start-drive-suceava.git
```

### Eroare "wrangler login"
```bash
# Alternativ: folosește API token
export CLOUDFLARE_API_TOKEN=your_token_here
npx wrangler pages deploy dist --project-name=start-drive-suceava
```

---

## 📧 Configurare Domeniu Custom (Opțional)

În Cloudflare Pages:
1. **Custom domains** → **Set up a custom domain**
2. Adaugă: `www.startdrivebvl.ro` sau `startdrivebvl.ro`
3. Cloudflare va configura DNS-ul automat

---

## 📞 Contact

Dacă ai nevoie de ajutor:
- Documentație Cloudflare: https://developers.cloudflare.com/pages
- Documentație Astro: https://docs.astro.build

**Data:** 1 Decembrie 2024  
**Backup:** backup-complete-20251201_104933.tar.gz
