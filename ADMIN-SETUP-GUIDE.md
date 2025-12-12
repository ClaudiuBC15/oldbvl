# 🔐 Ghid Configurare Admin Panel - Decap CMS

## ✅ CE AI ACUM INSTALAT:

- ✅ **Admin Panel** la `/admin` 
- ✅ **9 Secțiuni Editabile:**
  - 📝 Blog Posts
  - 📸 Galerie Absolvenți  
  - ⭐ Testimoniale
  - 🚗 Flotă Vehicule
  - 👨‍🏫 Echipa Instructori
  - 🎁 Oferte Speciale
  - ❓ FAQ
  - 💰 Prețuri & Pachete
  - ⚙️ Setări Site (contact, banner)

---

## 🚀 PASUL 1: PUSH PE GITHUB

```bash
# În terminal, rulează:
cd /app
git init
git add .
git commit -m "✅ Admin panel instalat cu Decap CMS"
git branch -M main
git remote add origin https://github.com/TAU-USERNAME/start-drive-bvl.git
git push -u origin main
```

**IMPORTANT:** Înlocuiește `TAU-USERNAME` cu username-ul tău GitHub!

---

## 🔑 PASUL 2: CONFIGURARE GITHUB OAUTH

### A. Creează OAuth App pe GitHub:

1. Du-te la: https://github.com/settings/developers
2. Click **"New OAuth App"**
3. Completează:
   - **Application name:** `START DRIVE Admin`
   - **Homepage URL:** `https://bvlauto.pages.dev`
   - **Authorization callback URL:** `https://bvlauto.pages.dev/admin/`
4. Click **"Register application"**
5. **COPIAZĂ:**
   - ✅ **Client ID** (ex: `a1b2c3d4e5f6g7h8i9j0`)
   - ✅ **Client Secret** (click "Generate a new client secret")

---

## ☁️ PASUL 3: CONFIGURARE CLOUDFLARE

### A. Adaugă Environment Variables în Cloudflare:

1. Du-te în **Cloudflare Dashboard** → **Workers & Pages**
2. Selectează proiectul **`bvlauto`**
3. Click **Settings** → **Environment Variables**
4. Adaugă următoarele variabile:

```
GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxxxxxxx
OAUTH_CLIENT_ID=a1b2c3d4e5f6g7h8i9j0
OAUTH_CLIENT_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx
```

**Cum obții GITHUB_TOKEN:**
1. https://github.com/settings/tokens/new
2. Selectează scopes: `repo` (full control)
3. Click **"Generate token"**
4. **COPIAZĂ TOKEN-UL** (îl vezi o singură dată!)

---

## 🔧 PASUL 4: CONFIGURARE GIT GATEWAY

Actualizează fișierul `public/admin/config.yml`:

```yaml
backend:
  name: github
  repo: TAU-USERNAME/start-drive-bvl
  branch: main
  base_url: https://bvlauto.pages.dev
  auth_endpoint: /api/auth
```

**IMPORTANT:** Înlocuiește `TAU-USERNAME/start-drive-bvl` cu repo-ul tău!

---

## 📱 PASUL 5: CREEAZĂ API ROUTE PENTRU AUTH

Creează fișier `src/pages/api/auth.ts`:

```typescript
import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ url, redirect }) => {
  const code = url.searchParams.get('code');
  
  if (!code) {
    return new Response('Missing code', { status: 400 });
  }

  const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      client_id: import.meta.env.OAUTH_CLIENT_ID,
      client_secret: import.meta.env.OAUTH_CLIENT_SECRET,
      code,
    }),
  });

  const data = await tokenResponse.json();

  if (data.access_token) {
    return redirect(`/admin/#access_token=${data.access_token}`);
  }

  return new Response('Authentication failed', { status: 401 });
};
```

---

## ✅ PASUL 6: BUILD & DEPLOY

```bash
npm run build
npx wrangler pages deploy dist --project-name=bvlauto
```

---

## 🎉 GATA! ACCESEAZĂ ADMIN-UL:

1. **Mergi la:** `https://bvlauto.pages.dev/admin`
2. **Click:** "Login with GitHub"
3. **Autorizează** aplicația
4. **🎊 Ai acces la Admin Panel!**

---

## 📝 CE POȚI FACE DIN ADMIN:

### ✅ Adaugă Blog Post:
1. Click **"Blog Posts"** → **"New Blog Post"**
2. Completează: Titlu, Conținut, Imagine
3. Click **"Publish"** → **"Publish now"**
4. ✅ **Auto-deploy** în 2 minute!

### ✅ Upload Poze Absolvenți:
1. Click **"Galerie Absolvenți"** → **"New Gallery"**
2. **Drag & drop** imaginea
3. Completează: Nume, Categorie, Data
4. **Publish!**

### ✅ Modifică Număr Telefon/Email:
1. Click **"Setări Site"** → **"Informații Contact"**
2. Modifică ce vrei
3. **Save** → Deploy automat!

---

## 🔐 SECURITATE:

- ✅ **Doar TU** ai acces (autentificare GitHub)
- ✅ Toate modificările se salvează în **Git** (istoric complet)
- ✅ **Preview** înainte de publicare
- ✅ **Rollback** instant dacă e nevoie

---

## 🆘 PROBLEME FRECVENTE:

### ❌ "Failed to load config.yml"
→ Verifică că `public/admin/config.yml` există

### ❌ "Authentication failed"
→ Verifică Client ID/Secret în Cloudflare Environment Variables

### ❌ "Cannot save to GitHub"
→ Verifică GITHUB_TOKEN (trebuie să aibă scope `repo`)

---

## 📞 AJUTOR:

Dacă ai nevoie de help, trimite screenshot cu eroarea! 🚀
