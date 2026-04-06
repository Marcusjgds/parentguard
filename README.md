# 🛡️ ParentGuard — Contrôle Parental

Dashboard web moderne de contrôle parental. Interface complète avec tableau de bord, surveillance d'applications, temps d'écran, activité en direct et blocage de téléphone.

## ✨ Fonctionnalités

- **Tableau de bord** — Vue d'ensemble, stats quotidiennes, localisation
- **Temps d'écran** — Graphiques par heure/semaine, limites par app
- **Applications** — Liste de toutes les apps installées, blocage/autorisation rapide
- **Activité live** — Timeline de l'activité en temps réel
- **Blocage téléphone** — Blocage immédiat ou programmé (dîner, nuit, devoirs…)
- **Paramètres** — Notifications, sécurité, appareils liés
- **Multi-profils** — Gérez plusieurs enfants

## 🚀 Déploiement sur GitHub + Render

### 1. Pousser sur GitHub

```bash
git init
git add .
git commit -m "init: ParentGuard dashboard"
git branch -M main
git remote add origin https://github.com/VOTRE-USERNAME/parentguard.git
git push -u origin main
```

### 2. Déployer sur Render

1. Connectez-vous sur [render.com](https://render.com)
2. Cliquez **New → Static Site**
3. Connectez votre repo GitHub `parentguard`
4. Configurez :
   - **Name** : `parentguard`
   - **Branch** : `main`
   - **Root directory** : *(laisser vide)*
   - **Build command** : *(laisser vide)*
   - **Publish directory** : `.`
5. Cliquez **Create Static Site**

✅ Votre site sera disponible sur `https://parentguard.onrender.com`

## 📁 Structure des fichiers

```
parentguard/
├── index.html      # Interface principale
├── style.css       # Design complet
├── app.js          # Logique et données simulées
└── README.md       # Ce fichier
```

## 🔧 Prochaines étapes

Pour un vrai contrôle parental fonctionnel, il faudra :

- **Backend** : Node.js/Express ou Firebase pour stocker les données
- **App mobile** : React Native ou app Android/iOS pour l'agent sur le téléphone enfant
- **API** : Endpoints REST pour synchroniser l'activité en temps réel
- **Auth** : Authentification parent sécurisée (JWT)
- **WebSockets** : Pour l'activité live en temps réel

## 📱 Compatibilité

- ✅ Desktop
- ✅ Tablet
- ✅ Mobile (responsive)

---

Développé avec ❤️ par ParentGuard
