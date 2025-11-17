# 🚀 Guide de Déploiement - Ceramio Frontend

## 📦 Préparation

### 1. Installer les dépendances d'optimisation
```bash
cd frontend
npm install
```

### 2. Tester le build en local
```bash
npm run build
npm run preview
```

Le site sera accessible sur `http://localhost:4173`

---

## 🌐 Déploiement sur Vercel (Recommandé - Gratuit)

### Méthode 1 : Via GitHub (Automatique)

1. **Créer un compte GitHub** (si vous n'en avez pas)
   - Aller sur https://github.com
   - Créer un compte gratuit

2. **Créer un repository**
   ```bash
   cd C:\Users\msi\Desktop\Mio\ceramio
   git init
   git add .
   git commit -m "Initial commit"
   ```

3. **Pousser sur GitHub**
   - Créer un nouveau repository sur GitHub
   - Suivre les instructions pour pousser votre code

4. **Déployer sur Vercel**
   - Aller sur https://vercel.com
   - S'inscrire avec GitHub
   - Cliquer "New Project"
   - Sélectionner votre repository
   - Framework Preset: **Vite**
   - Root Directory: **frontend**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Cliquer **Deploy**

✅ **Votre site sera en ligne en 2-3 minutes !**

---

## 🔷 Déploiement sur Netlify (Alternative gratuite)

### Via Netlify Drop (Plus simple)

1. **Build le projet**
   ```bash
   cd frontend
   npm run build
   ```

2. **Aller sur Netlify**
   - https://app.netlify.com/drop
   - Glisser-déposer le dossier `dist`

✅ **Site en ligne instantanément !**

### Via GitHub (Automatique)

1. Pousser votre code sur GitHub (voir méthode Vercel)
2. Aller sur https://netlify.com
3. S'inscrire avec GitHub
4. **New site from Git**
5. Sélectionner votre repository
6. Build command: `npm run build`
7. Publish directory: `frontend/dist`
8. Deploy

---

## 🐙 Déploiement sur GitHub Pages

```bash
cd frontend

# Installer gh-pages
npm install --save-dev gh-pages

# Ajouter dans package.json scripts:
# "deploy": "vite build && gh-pages -d dist"

# Déployer
npm run deploy
```

Site disponible sur: `https://votre-username.github.io/ceramio`

---

## 🔧 Configuration des Variables d'Environnement

### Sur Vercel
1. Aller dans Project Settings
2. Environment Variables
3. Ajouter :
   - `VITE_API_URL` = URL de votre backend
   - `VITE_APP_NAME` = Ceramio

### Sur Netlify
1. Site Settings
2. Build & Deploy → Environment
3. Ajouter les mêmes variables

---

## 📊 Optimisations Appliquées

✅ **Code Splitting** - Chunks séparés pour React, Animations, Utils
✅ **Minification** - Code JS/CSS compressé
✅ **Tree Shaking** - Code non utilisé supprimé
✅ **Console.log supprimés** - En production
✅ **Cache Headers** - Assets mis en cache 1 an
✅ **Lazy Loading** - Chargement à la demande
✅ **Compression Gzip** - Taille réduite de 70%
✅ **Security Headers** - XSS, Frame protection
✅ **Image Optimization** - Images inline < 4kb

---

## 🎯 URLs Après Déploiement

### Vercel
```
https://ceramio.vercel.app
ou
https://votre-projet.vercel.app
```

### Netlify
```
https://ceramio.netlify.app
ou
https://random-name-123.netlify.app
```

Vous pouvez ensuite configurer un domaine personnalisé !

---

## 🧪 Tester le Build Production

```bash
# Build
npm run build

# Voir la taille des fichiers
ls -lh dist

# Preview local
npm run preview

# Analyser le bundle
npm run build:analyze
```

---

## 📱 Performance Attendue

Après optimisations :
- ⚡ **First Load** : < 1s
- 📦 **Bundle Size** : ~300-400kb (gzipped)
- 🎨 **Lighthouse Score** : 90+
- 📱 **Mobile Ready** : 100%

---

## 🆘 Résolution de Problèmes

### Erreur de build
```bash
# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Routes ne fonctionnent pas
✅ Vérifier que `_redirects` est dans `public/`
✅ Vérifier `vercel.json` ou `netlify.toml`

### Images ne chargent pas
✅ Utiliser des chemins relatifs
✅ Mettre les images dans `public/`

---

## 🎉 Résumé Rapide

**Pour déployer rapidement :**

1. `npm run build` dans le dossier frontend
2. Glisser-déposer le dossier `dist` sur https://app.netlify.com/drop
3. ✅ Fini !

**Votre site Ceramio est maintenant en ligne ! 🎨**
