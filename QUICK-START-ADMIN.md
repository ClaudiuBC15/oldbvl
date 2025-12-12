# 🚀 QUICK START - Admin Panel START DRIVE

## ✅ CE AI INSTALAT ACUM:

**Admin Panel Complet** cu 9 secțiuni editabile:

| Secțiune | Ce poți edita | Exemple |
|----------|---------------|---------|
| 📝 **Blog** | Articole complete cu imagini | "Cum să iei permisul din prima?" |
| 📸 **Galerie** | Poze absolvenți promovați | 500+ poze cu cursanți fericiți |
| ⭐ **Testimoniale** | Recenzii + rating | Reviews de pe Google |
| 🚗 **Flotă** | Mașini, poze, specificații | Dacia Logan, Skoda Octavia, etc. |
| 👨‍🏫 **Echipa** | Instructori, poze, experiență | Florin Tofan, Sergiu Bivol, etc. |
| 🎁 **Oferte** | Promoții, reduceri, bannere | Oferta Crăciun -200 RON |
| ❓ **FAQ** | Întrebări frecvente | "Cât costă permisul categoria B?" |
| 💰 **Prețuri** | Tarife categorii | Preț B: 2500 RON |
| ⚙️ **Setări** | Telefon, email, program | 0744 420 905, program |

---

## 🔑 PASUL 1: CONFIGURARE GITHUB (5 minute)

### A) Creează repository GitHub:

```bash
# 1. Du-te pe https://github.com/new
# 2. Nume repo: start-drive-bvl
# 3. Public sau Private (la alegere)
# 4. NU bifa "Initialize with README"
# 5. Click "Create repository"
```

### B) Push codul pe GitHub:

```bash
cd /app
git init
git add .
git commit -m "✅ Admin panel instalat"
git branch -M main
git remote add origin https://github.com/TAU-USERNAME/start-drive-bvl.git
git push -u origin main
```

**⚠️ IMPORTANT:** Înlocuiește `TAU-USERNAME` cu username-ul tău GitHub!

---

## 🔐 PASUL 2: GITHUB OAUTH (3 minute)

### Creează OAuth App:

1. **Mergi pe:** https://github.com/settings/developers
2. Click **"New OAuth App"**
3. **Completează:**
   ```
   Application name: START DRIVE Admin
   Homepage URL: https://bvlauto.pages.dev
   Authorization callback URL: https://bvlauto.pages.dev/admin/
   ```
4. Click **"Register application"**
5. **NOTEAZĂ:**
   - ✅ Client ID (ex: `a1b2c3d4e5f6`)
   - ✅ Client Secret (click "Generate" apoi copiază)

---

## 🌐 PASUL 3: CLOUDFLARE ENVIRONMENT VARIABLES (2 minute)

1. **Cloudflare Dashboard** → **Workers & Pages** → **bvlauto**
2. **Settings** → **Environment Variables**
3. **Adaugă 3 variabile:**

```
Nume: GITHUB_TOKEN
Valoare: ghp_xxxxxxxxxxxxxxxxxxxxxxxx

Nume: OAUTH_CLIENT_ID  
Valoare: a1b2c3d4e5f6

Nume: OAUTH_CLIENT_SECRET
Valoare: xxxxxxxxxxxxxxxxxxxxxxxx
```

### Cum obții GITHUB_TOKEN:
1. https://github.com/settings/tokens/new
2. Bifează: **`repo`** (full control of private repositories)
3. Click **"Generate token"**
4. **COPIAZĂ** (îl vezi o singură dată!)

---

## 📝 PASUL 4: ACTUALIZEAZĂ CONFIG (1 minut)

Editează `public/admin/config.yml` - schimbă:

```yaml
backend:
  name: github
  repo: TAU-USERNAME/start-drive-bvl  # ← SCHIMBĂ CU AL TĂU!
  branch: main
```

---

## 🚀 PASUL 5: DEPLOY (1 minut)

```bash
npm run build
npx wrangler pages deploy dist --project-name=bvlauto
```

---

## 🎉 GATA! ACCESEAZĂ ADMIN:

**URL:** https://bvlauto.pages.dev/admin

### Primul Login:
1. Click **"Login with GitHub"**
2. **Authorize** aplicația
3. ✅ **Ești în Admin Panel!**

---

## 📱 EXEMPLU: ADAUGĂ BLOG POST

1. **Click** "📝 Blog Posts" → **"New Blog Post"**
2. **Completează:**
   - Titlu: "Top 5 Sfaturi Pentru Examenul Auto"
   - Data: 2024-12-11
   - Autor: START DRIVE Team
   - Imagine: **Upload** sau URL
   - Descriere: Text scurt
   - Conținut: Scrie articolul (suportă Markdown)
   - Categorie: Sfaturi
3. Click **"Publish"** → **"Publish now"**
4. ✅ **Auto-deploy în ~2 minute!**

---

## 📸 EXEMPLU: ADAUGĂ POZĂ ABSOLVENT

1. **Click** "📸 Galerie Absolvenți" → **"New Gallery"**
2. **Drag & drop** poza absolventului
3. **Completează:**
   - Nume: "Gabriel Balan"
   - Categorie: B
   - Data: 2024-12-11
   - Instructor: Florin Tofan (opțional)
   - Testimonial: "Instructor super răbdător!" (opțional)
4. Click **"Publish"**
5. ✅ **Poza apare pe site instant!**

---

## ⚙️ EXEMPLU: MODIFICĂ TELEFON/EMAIL

1. **Click** "⚙️ Setări Site" → **"Informații Contact"**
2. **Schimbă** ce vrei:
   - Telefon: 0744 420 905
   - Email: scoala.bvl@gmail.com
   - Program: Luni-Vineri 9:00-18:00
3. Click **"Save"**
4. ✅ **Se updatează pe ÎNTREG site-ul automat!**

---

## 🎁 EXEMPLU: EDITEAZĂ OFERTA CRĂCIUN

1. **Click** "🎁 Oferte Speciale"
2. **Creează ofertă nouă:**
   - Titlu: "MEGA REDUCERE CRĂCIUN"
   - Reducere: 300 RON
   - Data început: 20 Decembrie 2024
   - Data sfârșit: 27 Decembrie 2024
   - Banner: Upload poză
   - Activ: ✅ DA
3. **Publish**
4. ✅ **Bannerul apare pe homepage!**

---

## 🔄 WORKFLOW ZILNIC:

```
1. Mergi pe /admin
2. Adaugi conținut (blog, poze, testimoniale)
3. Click "Publish"
4. ✅ Deploy automat în Git
5. ✅ Site actualizat în 1-2 minute!
```

---

## 🛡️ SECURITATE:

- ✅ **Doar TU** ai acces (GitHub OAuth)
- ✅ Toate schimbările = **commit în Git** (istoric complet)
- ✅ **Preview** înainte de publicare
- ✅ **Rollback** instant la versiuni anterioare

---

## 🆘 PROBLEME?

### ❌ "Cannot access /admin"
→ Verifică că ai făcut `npm run build` și deploy

### ❌ "Authentication failed"  
→ Verifică OAUTH_CLIENT_ID/SECRET în Cloudflare

### ❌ "Cannot save to repository"
→ Verifică GITHUB_TOKEN (trebuie scope `repo`)

### ❌ "Config file not found"
→ Verifică că `public/admin/config.yml` există

---

## 💡 TIPS:

- ✅ **Markdown support** în Blog (bold, italic, liste, linkuri)
- ✅ **Image optimization** automat
- ✅ **SEO friendly** URLs generate automat
- ✅ **Mobile responsive** admin panel
- ✅ **Multi-tab editing** (nu pierzi datele)

---

## 📞 NEXT STEPS:

1. ✅ Configurează GitHub OAuth
2. ✅ Adaugă Environment Variables în Cloudflare  
3. ✅ Deploy
4. ✅ Începe să adaugi conținut!

**Succes!** 🚀🎉
