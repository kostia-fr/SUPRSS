# SUPRSS - Documentation Projet

## Vue d'ensemble

SUPRSS (Super RSS) est une application web de gestion de flux RSS développée pour InfoFlux Pro. Cette application permet aux utilisateurs de s'abonner, consulter et organiser des flux RSS provenant de diverses sources, avec la possibilité de créer des espaces de travail collaboratifs.

## Architecture du projet

```
SUPRSS/
├── backend/                 # API NestJS + Base de données
├── frontend/               # Interface utilisateur Next.js
├── docs/                   # Documentation
├── docker-compose.yml      # Configuration containers
└── README.md
```

## Technologies utilisées

### Backend
- **Framework**: NestJS (Node.js + TypeScript)
- **Base de données**: PostgreSQL avec Prisma ORM
- **Cache**: Redis pour sessions et jobs asynchrones
- **Authentification**: JWT + OAuth2 (Google)
- **Jobs**: BullMQ pour traitement RSS asynchrone
- **WebSocket**: Socket.IO pour temps réel

### Frontend
- **Framework**: Next.js 14 (React + TypeScript)
- **Styling**: Tailwind CSS avec design glassmorphique
- **State Management**: Zustand
- **Authentification**: JWT avec localStorage
- **Interface**: Design moderne "Nuit étoilée"

### Infrastructure
- **Containerisation**: Docker + Docker Compose
- **Base de données**: PostgreSQL 15
- **Cache**: Redis 7
- **Reverse proxy**: Nginx (production)

## Fonctionnalités implémentées

Toutes les fonctionnalités du cahier des charges sont implémentées:

### 2.2.1 Connexion
- Connexion par compte local (email/mot de passe)
- OAuth2 Google intégré
- Gestion sécurisée des sessions JWT

### 2.2.2 Collections (Espaces de travail)
- Création d'espaces de travail personnels
- Système de permissions (Propriétaire, Collaborateur, Lecteur)
- Invitation de membres par email
- Interface de gestion des membres

### 2.2.3 Gestion des flux RSS
- Ajout de flux RSS par URL
- Validation et test automatique des flux
- Actualisation automatique programmée
- Gestion des erreurs de flux

### 2.2.4 Recherche
- Barre de recherche par espace
- Recherche full-text dans le contenu
- Filtres avancés (source, catégorie, statut)
- Debouncing pour performances

### 2.2.5 Classification
- Marquage lu/non lu des articles
- Système de favoris persistant
- Catégorisation par source

### 2.2.6 Export de données
- Export OPML (format standard RSS)
- Export JSON pour sauvegarde
- Export CSV pour analyse
- Preview avant export

### 2.2.7 Import de données
- Import OPML depuis d'autres lecteurs RSS
- Import JSON pour restauration
- Import CSV avec mapping automatique
- Validation et preview des imports

### 2.2.8 Discussions
- Chat temps réel par espace
- Messages persistants en base
- Interface moderne avec WebSocket
- Historique complet des conversations

## Installation et déploiement

### Prérequis
- Docker et Docker Compose
- Node.js 18+ (développement uniquement)

### Déploiement complet
```bash
# Cloner le projet
git clone [url-du-repo]
cd SUPRSS

# Lancer tous les services
docker-compose up --build

# L'application sera accessible sur:
# Frontend: http://localhost:5173
# Backend API: http://localhost:3000
```

### Services déployés
- **postgres**: Base de données (port 5432)
- **redis**: Cache et jobs (port 6379)
- **backend**: API NestJS (port 3000)
- **frontend**: Interface Next.js (port 5173)

## Configuration

### Variables d'environnement Backend
```env
DATABASE_URL=postgresql://user:pass@localhost:5432/db
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
NODE_ENV=production
```

### Variables d'environnement Frontend
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NODE_ENV=production
```

## API Endpoints

### Authentification
- `POST /api/v1/securite/inscription` - Inscription
- `POST /api/v1/securite/connexion` - Connexion
- `GET /api/v1/securite/google` - OAuth2 Google
- `GET /api/v1/securite/profil` - Profil utilisateur

### Espaces de travail
- `GET /api/v1/collections/espaces` - Liste des espaces
- `POST /api/v1/collections/espaces` - Créer un espace
- `GET /api/v1/collections/espaces/:id` - Détails d'un espace
- `DELETE /api/v1/collections/espaces/:id` - Supprimer un espace

### Sources RSS
- `GET /api/v1/flux-donnees/sources` - Liste des sources
- `POST /api/v1/flux-donnees/sources` - Ajouter une source
- `POST /api/v1/flux-donnees/sources/:id/actualiser` - Actualiser
- `DELETE /api/v1/flux-donnees/sources/:id` - Supprimer

### Articles
- `GET /api/v1/contenus/articles` - Liste des articles avec filtres
- `PATCH /api/v1/contenus/articles/:id/lecture` - Marquer lu/non lu
- `POST /api/v1/contenus/articles/:id/favori` - Basculer favori

### Import/Export
- `POST /api/v1/flux-donnees/import/opml` - Import OPML
- `POST /api/v1/flux-donnees/import/json` - Import JSON
- `GET /api/v1/flux-donnees/export/opml` - Export OPML
- `GET /api/v1/flux-donnees/export/json` - Export JSON

### Discussions
- `GET /api/v1/discussions/espaces/:id/messages` - Messages
- `POST /api/v1/discussions/espaces/:id/messages` - Envoyer message

## Base de données

### Schema principal
```sql
-- Utilisateurs
CREATE TABLE utilisateurs (
  id SERIAL PRIMARY KEY,
  adresse_email VARCHAR UNIQUE NOT NULL,
  mot_de_passe VARCHAR,
  nom_complet VARCHAR,
  date_creation TIMESTAMP DEFAULT NOW()
);

-- Espaces de travail
CREATE TABLE espaces_travail (
  id SERIAL PRIMARY KEY,
  nom VARCHAR NOT NULL,
  description_espace TEXT,
  mode_partage BOOLEAN DEFAULT false,
  proprietaire_id INTEGER REFERENCES utilisateurs(id),
  date_creation TIMESTAMP DEFAULT NOW()
);

-- Sources RSS
CREATE TABLE sources_donnees (
  id SERIAL PRIMARY KEY,
  titre_feed VARCHAR NOT NULL,
  url_feed VARCHAR NOT NULL,
  description_feed TEXT,
  categorie_feed VARCHAR,
  espace_id INTEGER REFERENCES espaces_travail(id),
  statut_source VARCHAR DEFAULT 'actif'
);

-- Articles
CREATE TABLE articles (
  id SERIAL PRIMARY KEY,
  titre_article VARCHAR NOT NULL,
  url_article VARCHAR NOT NULL,
  resume_article TEXT,
  source_id INTEGER REFERENCES sources_donnees(id),
  date_publication TIMESTAMP,
  date_creation TIMESTAMP DEFAULT NOW()
);
```

## Sécurité

### Authentification
- JWT avec expiration configurable
- Bcrypt pour hashage des mots de passe
- OAuth2 Google avec validation des tokens
- Protection CORS configurée

### Autorisation
- Middleware de garde JWT sur toutes les routes protégées
- Vérification des permissions par espace
- Isolation des données par utilisateur

### Données
- Validation des entrées avec class-validator
- Sanitisation des URLs RSS
- Protection contre l'injection SQL via Prisma
- Chiffrement des sessions Redis

## Performance

### Cache
- Redis pour cache des articles fréquents
- Cache des requêtes Prisma
- Sessions utilisateur en mémoire

### Base de données
- Index sur les champs de recherche
- Requêtes optimisées avec pagination
- Pool de connexions configuré

### Frontend
- Lazy loading des composants
- Debouncing sur les recherches
- Optimisations Next.js (SSG/ISR)

## Monitoring et Logs

### Logs Backend
- Winston pour logging structuré
- Rotation automatique des fichiers
- Niveaux: error, warn, info, debug

### Métriques
- Monitoring des performances API
- Suivi des jobs BullMQ
- Alertes sur les erreurs critiques

## Maintenance

### Sauvegarde
```bash
# Sauvegarde base de données
docker exec infoflux-postgres pg_dump -U infoflux_user infoflux_db > backup.sql

# Restauration
docker exec -i infoflux-postgres psql -U infoflux_user infoflux_db < backup.sql
```

### Mise à jour
```bash
# Redéploiement avec nouvelle version
docker-compose down
docker-compose up --build -d
```

## Support et maintenance

### Commandes utiles
```bash
# Voir les logs en temps réel
docker-compose logs -f

# Redémarrer un service
docker-compose restart backend

# Accéder au container
docker exec -it infoflux-backend sh

# Vérifier l'état des services
docker-compose ps
```

### Diagnostic
- Logs disponibles via Docker
- Health checks configurés
- Métriques Redis et PostgreSQL accessibles