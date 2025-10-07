# Animated Todo App ✨

Une application Todo List moderne et élégante avec un design glassmorphism magnifique, des animations fluides et une persistance des données.

![Animated Todo App](https://lovable.dev/opengraph-image-p98pqg.png)

## 🎯 Description

Animated Todo App est une application web minimaliste permettant de gérer vos tâches quotidiennes avec style. L'interface utilise un design glassmorphism moderne avec un fond en gradient animé (violet/bleu) et des effets de flou élégants.

### Caractéristiques principales

- ✅ Interface moderne avec design glassmorphism
- 🎨 Animations CSS fluides (fade-in, slide-up, hover effects)
- 📱 Design 100% responsive (mobile, tablette, desktop)
- 💾 Persistance des données avec localStorage
- 🎯 Filtrage des tâches (toutes / en cours / terminées)
- 🗑️ Ajout, marquage et suppression de tâches
- 📊 Compteur de tâches actives

## 🛠️ Stack Technique

- **React** - Bibliothèque JavaScript pour l'interface utilisateur
- **TypeScript** - Typage statique pour JavaScript
- **Tailwind CSS** - Framework CSS utilitaire
- **Vite** - Build tool ultra-rapide
- **Lucide React** - Icônes modernes
- **Sonner** - Notifications toast élégantes
- **shadcn/ui** - Composants UI réutilisables

## 🚀 Installation et Lancement

### Prérequis

- Node.js (v18 ou supérieur)
- npm ou bun

### Étapes d'installation

```bash
# 1. Cloner le repository
git clone <votre-repo-url>

# 2. Naviguer dans le dossier du projet
cd animated-todo-app

# 3. Installer les dépendances
npm install
# ou
bun install

# 4. Lancer l'application en mode développement
npm run dev
# ou
bun dev

# 5. Ouvrir votre navigateur à l'adresse
http://localhost:8080
```

### Build pour production

```bash
# Créer une version optimisée pour la production
npm run build
# ou
bun run build

# Prévisualiser la version de production
npm run preview
# ou
bun run preview
```

## 📦 Déploiement sur GitHub Pages

### Méthode 1: Via GitHub Actions (Recommandé)

1. **Créer un workflow GitHub Actions**

Créez le fichier `.github/workflows/deploy.yml` :

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v2
        with:
          path: ./dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v3
```

2. **Activer GitHub Pages**
   - Allez dans Settings > Pages
   - Source: GitHub Actions
   - Sauvegardez

3. **Mettre à jour vite.config.ts**

Ajoutez le `base` correspondant à votre repository:

```typescript
export default defineConfig({
  base: '/nom-de-votre-repo/',
  // ... reste de la config
})
```

4. **Push vers GitHub**

```bash
git add .
git commit -m "Setup GitHub Pages deployment"
git push origin main
```

### Méthode 2: Déploiement manuel avec gh-pages

```bash
# 1. Installer gh-pages
npm install --save-dev gh-pages

# 2. Ajouter les scripts dans package.json
# "predeploy": "npm run build",
# "deploy": "gh-pages -d dist"

# 3. Déployer
npm run deploy
```

### Accéder à votre application

Une fois déployé, votre application sera accessible à :
```
https://votre-username.github.io/nom-de-votre-repo/
```

## 🎨 Fonctionnalités

### Ajouter une tâche
Tapez votre tâche dans le champ de saisie et appuyez sur le bouton "+" ou la touche Entrée.

### Marquer comme terminée
Cliquez sur le cercle à gauche de la tâche pour la marquer comme terminée/non terminée.

### Supprimer une tâche
Survolez une tâche et cliquez sur l'icône de corbeille pour la supprimer.

### Filtrer les tâches
Utilisez les boutons de filtre pour afficher toutes les tâches, uniquement les tâches en cours, ou uniquement les tâches terminées.

## 👥 Public Cible

- Étudiants souhaitant organiser leurs devoirs
- Professionnels gérant leurs tâches quotidiennes
- Toute personne cherchant un outil simple et élégant pour gérer ses to-dos

## 📝 Cas d'utilisation

1. **Gestion personnelle** - Suivre vos tâches quotidiennes
2. **Listes de courses** - Noter ce dont vous avez besoin
3. **Planification de projet** - Décomposer un projet en tâches simples
4. **Objectifs** - Suivre vos objectifs à court terme

## 🌐 Lovable

Ce projet a été créé avec [Lovable](https://lovable.dev/), une plateforme de développement web moderne.

**URL du projet**: https://lovable.dev/projects/e18aa728-e0da-4f12-a6a4-f8cbdd58e699

## 📄 Licence

Ce projet est open source et disponible sous licence MIT.

---

**Made with ❤️ using Lovable**
