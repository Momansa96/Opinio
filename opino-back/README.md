# Opino Backend (NestJS)

API backend pour la plateforme de sondages anonymes Opino.

## 🚀 Stack Technique

- **Framework**: NestJS
- **Base de données**: PostgreSQL
- **ORM**: Prisma
- **Authentification**: JWT + Passport
- **Validation**: class-validator

## 📋 Prérequis

- Node.js >= 18
- PostgreSQL >= 14
- npm ou yarn

## 🛠 Installation

```bash
# Installer les dépendances
npm install

# Copier le fichier d'environnement
cp .env.example .env

# Configurer votre DATABASE_URL dans .env
```

## 🗄 Configuration de la base de données

1. Créer une base de données PostgreSQL
2. Mettre à jour `DATABASE_URL` dans `.env`
3. Lancer les migrations Prisma :

```bash
npx prisma migrate dev --name init
npx prisma generate
```

## 👤 Créer un compte Admin

```bash
# Ouvrir Prisma Studio
npx prisma studio

# Créer un Admin avec :
# - email: admin@opino.com
# - password: (hashé avec bcrypt)
```

Ou via script Node.js :

```javascript
const bcrypt = require('bcrypt');
const password = await bcrypt.hash('votre-mot-de-passe', 10);
// Insérer dans la table Admin
```

## 🏃 Lancement

```bash
# Développement
npm run start:dev

# Production
npm run build
npm run start:prod
```

L'API sera accessible sur `http://localhost:3001/api`

## 📚 Endpoints

### Auth
- `POST /api/auth/login` - Connexion admin

### Surveys (protégé par JWT)
- `GET /api/surveys` - Liste des sondages
- `POST /api/surveys` - Créer un sondage
- `GET /api/surveys/:id` - Détails d'un sondage
- `PATCH /api/surveys/:id` - Mettre à jour un sondage
- `DELETE /api/surveys/:id` - Archiver un sondage
- `GET /api/surveys/:id/results` - Résultats d'un sondage

### Public
- `GET /api/surveys/:id/public` - Sondage public
- `POST /api/responses` - Soumettre une réponse

## 🔒 Anti-Fraude

Le système implémente plusieurs mécanismes :
- Fingerprint de navigateur (hashé)
- Limite par IP (hashée)
- Cookie "déjà voté"
- Aucune donnée personnelle stockée

## 📦 Déploiement

### Render.com (gratuit)

1. Créer un nouveau Web Service
2. Connecter le repo GitHub
3. Configurer les variables d'environnement
4. Build Command: `npm install && npx prisma generate && npm run build`
5. Start Command: `npm run start:prod`

### Neon PostgreSQL (gratuit)

1. Créer un projet sur [Neon](https://neon.tech)
2. Copier la `DATABASE_URL`
3. Ajouter dans les variables d'environnement Render
