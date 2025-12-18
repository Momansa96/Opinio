# 🚀 Guide d'Onboarding - Opino

Guide complet pour démarrer avec Opino et créer votre premier sondage.

## 📋 Prérequis

- Node.js >= 18
- npm ou yarn
- PostgreSQL (local ou cloud)

---

## Option 1 : PostgreSQL Local avec Docker (Recommandé) 🐳

### 1. Installer Docker Desktop
Téléchargez et installez Docker Desktop : https://www.docker.com/products/docker-desktop/

### 2. Démarrer PostgreSQL avec Docker

```bash
cd /Users/orkcomp001/WebstormProjects/OpinoApp

# Créer et démarrer PostgreSQL
docker run --name opino-postgres \
  -e POSTGRES_USER=opino \
  -e POSTGRES_PASSWORD=opino123 \
  -e POSTGRES_DB=opino \
  -p 5432:5432 \
  -d postgres:15-alpine
```

### 3. Mettre à jour le fichier .env

```bash
cd opino-back
```

Éditer `.env` :
```env
DATABASE_URL="postgresql://opino:opino123@localhost:5432/opino?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"
PORT=3001
FRONTEND_URL="http://localhost:3000"
```

---

## Option 2 : PostgreSQL Cloud (Neon) - 100% Gratuit ☁️

### 1. Créer un compte Neon
1. Aller sur https://neon.tech
2. Créer un compte gratuit
3. Créer un nouveau projet "Opino"

### 2. Copier la connexion URL
Neon vous donnera une URL comme :
```
postgresql://user:password@ep-xxx.region.aws.neon.tech/opino?sslmode=require
```

### 3. Mettre à jour .env
```bash
cd opino-back
```

Éditer `.env` et remplacer `DATABASE_URL` par l'URL Neon.

---

## 🛠 Configuration Backend

```bash
cd /Users/orkcomp001/WebstormProjects/OpinoApp/opino-back

# 1. Installer les dépendances (si pas déjà fait)
npm install

# 2. Générer le client Prisma
npm run prisma:generate

# 3. Créer les tables dans la base de données
npm run prisma:migrate

# 4. Créer le compte admin par défaut
npm run prisma:seed
```

Vous devriez voir :
```
✅ Admin créé: admin@opino.com
📧 Email: admin@opino.com
🔑 Mot de passe: admin123
⚠️  Pensez à changer ce mot de passe en production !
```

### Démarrer le backend

```bash
npm run start:dev
```

Le backend sera accessible sur **http://localhost:3001/api**

---

## 🎨 Configuration Frontend

```bash
cd /Users/orkcomp001/WebstormProjects/OpinoApp/opino-front

# 1. Installer les dépendances (si pas déjà fait)
npm install

# 2. Vérifier le fichier .env.local
cat .env.local
# Doit contenir :
# NEXT_PUBLIC_API_URL=http://localhost:3001/api

# 3. Démarrer le frontend
npm run dev
```

Le frontend sera accessible sur **http://localhost:3000** (ou 3001 si 3000 est occupé)

---

## 🎯 Créer Votre Premier Sondage

### 1. Se connecter en tant qu'admin

1. Ouvrir http://localhost:3000 (ou le port affiché)
2. Cliquer sur "Découvrir les sondages"
3. Dans la barre d'adresse, aller à `/admin/login`
4. Se connecter :
   - **Email** : `admin@opino.com`
   - **Mot de passe** : `admin123`

### 2. Créer un sondage

1. Cliquer sur "➕ Nouveau sondage"
2. Remplir le formulaire :
   - **Titre** : Ex. "Quel est votre langage de programmation préféré ?"
   - **Description** : Ex. "Aidez-nous à mieux comprendre vos préférences"
   - **Catégorie** : Ex. "Technologie"
   - ✅ **Afficher les résultats publiquement** : Cocher

3. Ajouter des questions :
   - **Question 1** :
     - Texte : "Votre langage préféré ?"
     - Type : Choix unique
     - Options :
       ```
       JavaScript
       Python
       TypeScript
       Go
       Rust
       ```

4. Cliquer sur "Créer le sondage"

### 3. Tester le sondage

1. Dans le dashboard, cliquer sur "Voir" sur votre sondage
2. Vous serez redirigé vers la page publique `/s/{id}`
3. Répondre au sondage
4. Si "Afficher les résultats publiquement" est activé, vous verrez les résultats

### 4. Partager le sondage

Copier le lien affiché (ex: `http://localhost:3000/s/abc123`) et le partager !

---

## 🔧 Commandes Utiles

### Backend
```bash
cd opino-back

# Voir les logs du backend
npm run start:dev

# Ouvrir Prisma Studio (interface graphique BDD)
npm run prisma:studio

# Créer une nouvelle migration
npm run prisma:migrate

# Reset la base de données (⚠️ DANGER - efface toutes les données)
npx prisma migrate reset
```

### Frontend
```bash
cd opino-front

# Build pour production
npm run build

# Lancer en production
npm run start
```

### Docker
```bash
# Voir les conteneurs actifs
docker ps

# Arrêter PostgreSQL
docker stop opino-postgres

# Redémarrer PostgreSQL
docker start opino-postgres

# Supprimer le conteneur (⚠️ efface les données)
docker rm -f opino-postgres
```

---

## ✅ Checklist Onboarding

- [ ] PostgreSQL démarré (Docker ou Neon)
- [ ] `.env` configuré dans `opino-back`
- [ ] Dépendances installées (`npm install`)
- [ ] Migrations exécutées (`npm run prisma:migrate`)
- [ ] Seed exécuté (admin créé)
- [ ] Backend démarré (`npm run start:dev`)
- [ ] Frontend démarré (`npm run dev`)
- [ ] Connexion admin réussie
- [ ] Premier sondage créé
- [ ] Sondage testé

---

## 🆘 Problèmes Courants

### "Connection refused" à PostgreSQL
- Vérifier que PostgreSQL tourne : `docker ps`
- Vérifier le `DATABASE_URL` dans `.env`

### "Cannot find module '@prisma/client'"
```bash
npm run prisma:generate
```

### Port 3000 déjà utilisé
Next.js utilisera automatiquement le port 3001. Vérifier le message au démarrage.

### Erreur CORS
Vérifier que `FRONTEND_URL` dans `opino-back/.env` correspond au port utilisé par le frontend.

---

## 🎉 Félicitations !

Vous avez terminé l'onboarding d'Opino ! Vous pouvez maintenant :
- Créer des sondages
- Les partager avec vos contacts
- Consulter les résultats en temps réel
