# Opino Frontend (Next.js)

Interface web pour la plateforme de sondages anonymes Opino.

## 🚀 Stack Technique

- **Framework**: Next.js 15 (App Router)
- **UI**: React 19
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **HTTP Client**: Axios
- **Fingerprinting**: Custom implementation

## 📋 Prérequis

- Node.js >= 18
- npm ou yarn

## 🛠 Installation

```bash
# Installer les dépendances
npm install

# Copier le fichier d'environnement
cp .env.local.example .env.local

# Configurer l'URL de l'API
# NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## 🏃 Lancement

```bash
# Développement
npm run dev

# Build production
npm run build
npm run start
```

L'application sera accessible sur `http://localhost:3000`

## 📁 Structure

```
app/
├── page.tsx                    # Landing page
├── admin/
│   ├── login/                  # Connexion admin
│   ├── dashboard/              # Tableau de bord
│   └── surveys/
│       ├── new/                # Créer un sondage
│       └── [id]/               # Résultats admin
└── s/
    └── [id]/
        ├── page.tsx            # Sondage public
        └── results/            # Résultats publics

components/                     # Composants réutilisables
lib/
├── api.ts                      # Client API
└── fingerprint.ts              # Génération de fingerprint
```

## 🎨 Pages Principales

### Public
- `/` - Landing page
- `/s/[id]` - Répondre à un sondage
- `/s/[id]/results` - Voir les résultats (si public)

### Admin (protégé)
- `/admin/login` - Connexion
- `/admin/dashboard` - Liste des sondages
- `/admin/surveys/new` - Créer un sondage
- `/admin/surveys/[id]` - Résultats détaillés

## 🔒 Anti-Fraude (Client)

- Génération de fingerprint unique basé sur :
  - User Agent
  - Résolution d'écran
  - Canvas fingerprint
  - Timezone
- Cookie localStorage "déjà voté"
- Envoi du fingerprint hashé au backend

## 🎨 Identité Visuelle

- **Couleur principale**: Vert (#16a34a - #22c55e)
- **Style**: Minimaliste, moderne
- **Message clé**: Anonymat et simplicité

## 📦 Déploiement

### Vercel (recommandé, gratuit)

1. Pusher le code sur GitHub
2. Connecter le repo à [Vercel](https://vercel.com)
3. Configurer les variables d'environnement :
   - `NEXT_PUBLIC_API_URL=https://votre-api.onrender.com/api`
4. Déployer automatiquement

### Variables d'environnement

```env
NEXT_PUBLIC_API_URL=https://opino-back.onrender.com/api
```

## 🔧 Configuration

### Tailwind

Les couleurs sont configurées dans `tailwind.config.ts` :

```typescript
colors: {
  primary: {
    500: '#22c55e',
    600: '#16a34a',
    ...
  }
}
```

### API Client

Le client API est configuré dans `lib/api.ts` avec :
- Intercepteur JWT automatique
- Gestion d'erreurs
- Base URL configurable

## 🚀 Fonctionnalités

### Admin
- ✅ Authentification JWT
- ✅ Création de sondages
- ✅ Gestion des statuts (Actif/Fermé/Archivé)
- ✅ Visualisation des résultats (graphiques)
- ✅ Export CSV

### Public
- ✅ Répondre anonymement
- ✅ Voir les résultats (si activé)
- ✅ Partage social (WhatsApp, Facebook, Twitter)
- ✅ Protection anti-fraude

## 🎯 Prochaines Étapes

- [ ] Ajouter des animations
- [ ] Mode sombre
- [ ] PWA (Progressive Web App)
- [ ] i18n (internationalisation)
- [ ] Analytics
