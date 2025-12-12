# 🚀 INSTRUCȚIUNI DEPLOY - START DRIVE BVL

## 📦 Pregătit pentru Deploy pe GitHub & Cloudflare Pages

Totul este gata! Codul este commit-at și pregătit pentru push pe GitHub.

---

## 🎯 OPȚIUNEA 1: Deploy RAPID pe Cloudflare Pages (RECOMANDAT)

### Pasul 1: Creează Repository pe GitHub

1. Du-te pe [github.com](https://github.com) și loghează-te
2. Click pe **"New repository"** (butonul verde "+" din stânga sus)
3. Setează:
   - **Repository name:** `start-drive-bvl`
   - **Description:** "Site oficial START DRIVE BVL - Școala de Șoferi Suceava"
   - **Public** sau **Private** (la alegere)
   - ❌ **NU** bifa "Initialize this repository with a README"
4. Click **"Create repository"**

### Pasul 2: Push Codul pe GitHub

GitHub îți va arăta comenzi. Folosește acestea în terminal:

```bash
# Adaugă remote origin (înlocuiește USERNAME cu al tău)
git remote add origin https://github.com/USERNAME/start-drive-bvl.git

# Push codul
git branch -M main
git push -u origin main
```

**Dacă îți cere user/password:**
- Username: username-ul tău de GitHub
- Password: **Personal Access Token** (NU parola contului!)
  - Generează token la: https://github.com/settings/tokens
  - Selectează: `repo` permissions
  - Copiază token-ul și folosește-l ca parolă

### Pasul 3: Deploy pe Cloudflare Pages (100% GRATUIT)

1. **Loghează-te pe Cloudflare:**
   - Du-te pe [dash.cloudflare.com](https://dash.cloudflare.com)
   - Creează cont gratuit dacă nu ai (NU trebuie card!)

2. **Creează Project:**
   - Click pe **"Workers & Pages"** din meniul lateral
   - Click pe **"Create application"**
   - Tab **"Pages"**
   - Click **"Connect to Git"**

3. **Conectează GitHub:**
   - Alege **GitHub**
   - Autorizează Cloudflare să acceseze GitHub-ul tău
   - Selectează repository-ul **"start-drive-bvl"**

4. **Configurează Build Settings:**
   ```
   Project name: start-drive-bvl
   Production branch: main
   Framework preset: Astro
   Build command: npm run build
   Build output directory: dist
   ```

5. **Environment Variables (OPȚIONAL):**
   - Dacă ai chei API (Google, Facebook), adaugă-le aici
   - Altfel, skip this step

6. **Deploy:**
   - Click **"Save and Deploy"**
   - Așteaptă 2-3 minute
   - ✅ **GATA! Site-ul este LIVE!** 🎉

### 🌐 Domain-ul Tău

După deploy vei primi un URL gratuit:
```
https://start-drive-bvl.pages.dev
```

**Vrei domain propriu (ex: startdrive.ro)?**
- În Cloudflare Pages → **"Custom domains"**
- Adaugă domeniul tău
- Urmează instrucțiunile pentru DNS

---

## 🎯 OPȚIUNEA 2: Deploy Direct cu Wrangler CLI

Dacă vrei să eviți GitHub și să faci deploy direct:

```bash
# 1. Instalează Wrangler
npm install -g wrangler

# 2. Login în Cloudflare
wrangler login

# 3. Build proiectul
npm run build

# 4. Deploy
wrangler pages deploy dist --project-name=start-drive-bvl
```

✅ **Gata! Site-ul e LIVE instant!**

---

## 🔄 UPDATE-uri Viitoare

### Deploy automat de pe GitHub:
1. Faci modificări în cod
2. Commit & push pe GitHub:
   ```bash
   git add .
   git commit -m "Descriere modificări"
   git push
   ```
3. ✅ Cloudflare Pages va face deploy automat în 2-3 minute!

### Deploy manual cu Wrangler:
```bash
npm run build
wrangler pages deploy dist --project-name=start-drive-bvl
```

---

## 📞 Probleme?

### Eroare la push pe GitHub:
```bash
# Verifică remote-ul
git remote -v

# Dacă e greșit, schimbă-l:
git remote set-url origin https://github.com/USERNAME/start-drive-bvl.git
```

### Build erorare pe Cloudflare:
- Verifică că Node.js version e >= 18
- În Cloudflare Pages Settings → Environment Variables → Add:
  - `NODE_VERSION` = `20`

### Site-ul nu se încarcă:
- Verifică în Cloudflare Pages → Deployments
- Caută logs pentru erori
- Asigură-te că `dist` folder conține fișierele

---

## ✅ CHECKLIST FINAL

- [ ] Repository creat pe GitHub
- [ ] Cod push-at pe GitHub (vezi toate fișierele acolo)
- [ ] Cloudflare account creat
- [ ] Project creat în Cloudflare Pages
- [ ] GitHub conectat la Cloudflare
- [ ] Build settings configurate corect
- [ ] Deploy rulează (2-3 min)
- [ ] Site LIVE pe `*.pages.dev`
- [ ] (Opțional) Custom domain configurat

---

## 🎉 SUCCES!

După deploy, site-ul tău va fi:
- ✅ **100% GRATUIT** (hosting, SSL, CDN)
- ✅ **RAPID** (CDN global Cloudflare)
- ✅ **SIGUR** (HTTPS automat)
- ✅ **SCALABIL** (trafic nelimitat)

**Site-ul START DRIVE BVL va fi LIVE în toată lumea!** 🚗💨

---

© 2024 START DRIVE BVL - Școala de Șoferi Suceava
