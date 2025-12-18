PLAN MVP – Opino (Plateforme de sondage 100% anonyme)

Stack choisie : Next.js (Front public + Admin), NestJS (API), PostgreSQL, Prisma

🧩 1. Identité du produit
🎯 Proposition de valeur

Opino – La plateforme la plus simple pour donner votre avis, de manière totalement anonyme.

🔑 3 messages marketing clés

Aucune inscription — aucune donnée personnelle collectée.

Une seule réponse possible par personne (anti-fraude intelligent).

Sondages courts, efficaces, partageables partout.

🎨 Identité visuelle

Logo déjà créé

Palette verte + minimaliste

Ton moderne, rassurant (confiance, anonymat, transparence)

🏗 2. Architecture générale du produit

La plateforme est divisée en 2 espaces distincts :

A. Espace Administrateur (Privé)

Accessible uniquement via /admin
→ Permet de créer, publier, consulter les résultats.

B. Espace Public (Anonyme)

Accessible via /s/{id}
→ Permet de voir le sondage, répondre, voir les résultats (optionnel).

🎨 3. MVP – Fonctionnalités essentielles
A. Back Office Administrateur
1. Connexion Admin

Email + mot de passe

1 seul compte créé manuellement dans la base

Interface simple

2. Dashboard Admin

Liste des sondages

Titre

Statut (Actif, Fermé, Archivé)

Nombre de réponses

3. Création d’un sondage

Champs du formulaire :

Titre

Description

Catégorie

1 à N questions

Type de question :

Oui / Non

Choix unique

Choix multiple

Échelle 1–5

Activer ou non :

résultats visibles publiquement

expiration du sondage

4. Gestion des sondages

Activer / désactiver / archiver

Suppression (soft delete)

Modification (si aucun vote encore reçu)

5. Résultats

Graphiques simples (bar chart / pie chart)

Total des votes

Statistiques anonymisées

Export CSV

6. Paramètres Admin

Modifier mot de passe

Gérer la sécurité (anti-fraude)

B. Espace Public (Participants anonymes)
1. Lire un sondage public

Donner accès à :

Titre

Description

Questions

La mention obligatoire :

“Votre réponse est totalement anonyme.”

2. Répondre au sondage

Aucun compte

Un seul device = un seul vote

Anti-fraude :

fingerprint de navigateur (hashé)

limite de vote par IP

cookie “déjà voté”

suppression de toute donnée personnelle

3. Résultats publics (optionnel)

Selon réglage du sondage :

visibles à tout le monde

visibles après vote

visibles uniquement à l’admin

4. Partage du sondage

Boutons :

Copier lien

WhatsApp

Facebook

X (Twitter)

🧠 4. Backend (NestJS) — Architecture Modulaire
/auth
/admin
/surveys
/questions
/responses
/antifraud
/analytics

🗄 5. Base de données – PostgreSQL (via Prisma)
Tables

Admin (1 ligne max)

Survey

Question

Response

AntiFraudRecord

Données sensibles ?

❌ Aucun stockage d’IP brute
❌ Aucun stockage de device direct
✔️ Seulement des hash anonymisés
✔️ Pratiques de “Privacy by Design”

🌐 6. Front-End (Next.js)
Pages principales :
/               → Landing page
/s/[id]         → Page du sondage public
/s/[id]/results → Résultats publics (si activé)
/admin/login    → Connexion admin
/admin          → Dashboard
/admin/new      → Nouveau sondage
/admin/s/[id]   → Résultats admin

UI Clean & Minimaliste

Mettre le logo Opino dans le header public

Utiliser Tailwind + composants custom

Mise en avant du message : "Votre vote est anonyme."

🔒 7. Anti-Fraude (Essentiel pour Opino)

MVP = Combinaison simple mais efficace :

1. Device Fingerprint (hashé)

User Agent

OS

Resolution
(On ne stocke aucun identifiant direct)

2. Cookie “déjà voté”

Expiration configurable

3. Limite par IP (minimale, non invasive)

Ex. :

Max 1 vote par IP toutes les X minutes

IP transformée → hashé + salage

4. Token unique par sondage (optionnel)

Envoyé via URL si nécessaire.

☁️ 8. Déploiement (100% Gratuit)
🚀 Front-End (Next.js)

👉 Vercel (gratuit, déploiement auto)

🚀 Back-End (NestJS)

👉 Render (offre gratuite)
⚠️ Oui, c’est gratuit :

750 heures/mois (si le service “sommeille”, c’est OK)

Re-démarrage lent mais acceptable pour MVP

ALTERNATIVES 100% GRATUITES :

Railway.app (plan gratuit limité mais OK pour MVP)

Fly.io (crédit gratuit initial)

🚀 Base de données PostgreSQL gratuite

Neon (génial + serverless + gratuit)

ou Supabase (plan free très bon pour MVP)

En résumé :
Service	Choix	Gratuit ?
Front	Vercel	✔️ Oui
Backend	Render	✔️ Oui
DB	Neon	✔️ Oui
📅 9. Roadmap MVP (Sprint par sprint)
Sprint 1 — Backend + DB

Création NestJS

Modules Survey / Questions / Responses

Anti-fraude v1

Tests basiques

Schémas Prisma

Sprint 2 — Front Admin

Login Admin

Dashboard

Création sondage

Résultats admin

Sprint 3 — Front Public

Page sondage public

Soumission anonyme

Résultats publics (optionnel)

Design final

Sprint 4 — Déploiement + Tests finaux

Intégration Vercel / Render / Neon

Vérification anti-fraude

Tests sur mobile

Mise en production

Voici donc l’arborescence complète et propre des deux projets, optimisée pour Opino.

🟦 📁 REPO 1 – FRONT-END (Next.js + Tailwind)

Chemin conseillé : opino-front/

opino-front/
│
├── .env.local
├── .gitignore
├── next.config.js
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
│
├── public/
│   ├── logo.svg (ou PNG)
│   └── favicon.ico
│
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Layout général
│   │   ├── page.tsx            # Landing page publique
│   │   │
│   │   ├── admin/
│   │   │   ├── login/
│   │   │   │   └── page.tsx    # Page de connexion admin
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx    # Tableau de bord admin
│   │   │   ├── surveys/
│   │   │   │   ├── new/
│   │   │   │   │   └── page.tsx    # Création de nouveau sondage
│   │   │   │   ├── [id]/
│   │   │   │   │   └── page.tsx    # Résultats admin
│   │   │   │   └── index.tsx       # Liste des sondages
│   │   │   └── layout.tsx          # Layout admin
│   │   │
│   │   ├── s/
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx        # Page sondage public
│   │   │   ├── [id]/
│   │   │   │   └── results/        # Résultats publics
│   │   │   │       └── page.tsx
│   │   │   └── layout.tsx          # Layout public sondages
│   │   │
│   │   └── api/                    # API routes internes si besoin
│   │
│   ├── components/
│   │   ├── SurveyForm.tsx
│   │   ├── QuestionRenderer.tsx
│   │   ├── Chart.tsx
│   │   ├── AdminHeader.tsx
│   │   ├── PublicHeader.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Loader.tsx
│   │
│   ├── lib/
│   │   ├── api.ts                 # client HTTP vers le backend Nest
│   │   ├── helpers.ts
│   │   └── antifraud.ts           # cookie / localStorage helper
│   │
│   └── styles/
│       └── globals.css
│
└── README.md

🟩 📁 REPO 2 – BACK-END (NestJS + Prisma + PostgreSQL)

Chemin conseillé : opino-back/

opino-back/
│
├── .env
├── .gitignore
├── nest-cli.json
├── package.json
├── tsconfig.json
├── tsconfig.build.json
│
├── prisma/
│   ├── schema.prisma             # Modèle SQL complet
│   └── migrations/               # Migrations auto
│
├── src/
│   ├── main.ts                   # Entrée API
│   ├── app.module.ts             # Root module
│   │
│   ├── admin/
│   │   ├── admin.module.ts
│   │   ├── admin.controller.ts
│   │   ├── admin.service.ts
│   │   └── dto/
│   │
│   ├── auth/
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── jwt.strategy.ts
│   │   └── dto/
│   │
│   ├── surveys/
│   │   ├── surveys.module.ts
│   │   ├── surveys.controller.ts
│   │   ├── surveys.service.ts
│   │   └── dto/
│   │
│   ├── questions/
│   │   ├── questions.module.ts
│   │   ├── questions.controller.ts
│   │   ├── questions.service.ts
│   │   └── dto/
│   │
│   ├── responses/
│   │   ├── responses.module.ts
│   │   ├── responses.controller.ts
│   │   ├── responses.service.ts
│   │   ├── antifraud.service.ts
│   │   └── dto/
│   │
│   ├── antifraud/
│   │   ├── antifraud.module.ts
│   │   ├── antifraud.service.ts
│   │   ├── fingerprint.util.ts
│   │   └── rate-limit.guard.ts
│   │
│   └── common/
│       ├── guards/
│       ├── decorators/
│       ├── interceptors/
│       └── utils/
│
└── README.md

🟧 3. Comment connecter les deux repos ?
Front → Back

Dans opino-front/src/lib/api.ts :

export const API_URL = process.env.NEXT_PUBLIC_API_URL;


Puis déploiement :

Sur Vercel : NEXT_PUBLIC_API_URL = https://opino-back.onrender.com

Sur Render : backend NestJS → URL auto de Render