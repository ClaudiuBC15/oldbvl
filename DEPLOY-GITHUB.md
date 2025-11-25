# 🚀 Ghid Complet: Urcă Site-ul pe GitHub + Cloudflare

## ✅ Pas 1: Creează un Repository pe GitHub

1. Mergi pe **https://github.com**
2. Click pe butonul **"New"** (sau **"+"** → New repository)
3. Completează:
   - **Repository name:** `start-drive-suceava` (sau orice nume vrei)
   - **Description:** "Site-ul școlii de șoferi START DRIVE BVL din Suceava"
   - **Private** sau **Public** (recomand Private pentru business)
4. Click **"Create repository"**

---

## ✅ Pas 2: Urcă Codul (Rulează comenzile în Terminal)

### **Dacă lucrezi în Webflow Workbench:**

Deschide **Terminal/Console** și copiază comenzile astea **una câte una**:

```bash
# 1. Intră în folderul proiectului
cd /app

# 2. Inițializează Git
git init

# 3. Adaugă toate fișierele
git add -A

# 4. Creează primul commit
git commit -m "🚀 Initial commit - START DRIVE BVL Suceava"

# 5. Conectează-te la GitHub (ÎNLOCUIEȘTE USERNAME cu username-ul tău GitHub!)
git remote add origin https://github.com/USERNAME/start-drive-suceava.git

# 6. Urcă codul pe GitHub
git branch -M main
git push -u origin main
```

**⚠️ IMPORTANT:** Înlocuiește `USERNAME` cu username-ul tău de GitHub!

Exemplu:
```bash
git remote add origin https://github.com/ion-popescu/start-drive-suceava.git
```

---

## ✅ Pas 3: Conectează Cloudflare Pages la GitHub

1. Mergi pe **https://dash.cloudflare.com**
2. Click pe **"Workers & Pages"**
3. Click pe **"Create Application"** → **"Pages"**
4. Click **"Connect to Git"**
5. Selectează repository-ul tău: **`start-drive-suceava`**
6. Configurări:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
7. Click **"Save and Deploy"**

**GATA!** 🎉 Site-ul se va deploya automat!

---

## 📋 Ce se întâmplă după:

- ✅ De fiecare dată când faci modificări și faci `git push`, site-ul se actualizează automat
- ✅ Ai backup automat pe GitHub
- ✅ Poți lucra în echipă
- ✅ Istoric complet al modificărilor

---

## 🆘 Probleme comune:

### "Permission denied" la push:
```bash
# Trebuie să te autentifici cu GitHub:
git config --global user.name "Numele Tău"
git config --global user.email "emailul@tau.com"
```

### "Repository not found":
Verifică că ai înlocuit corect `USERNAME` cu username-ul tău GitHub!

---

## 📞 Ajutor:

Dacă întâmpini probleme, trimite-mi screenshot-ul cu eroarea și te ajut imediat! 😊
