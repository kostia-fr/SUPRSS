# Dockerfile simple pour SUPRSS Backend Refactorisé
FROM node:18-alpine

# Dossier de travail
WORKDIR /app

# Copier les fichiers package.json des deux projets
COPY backend/package*.json ./backend/
COPY database/package*.json ./database/

# Installer les dépendances
RUN cd backend && npm ci
RUN cd database && npm ci

# Copier tout le code source
COPY backend/ ./backend/
COPY database/ ./database/

# Générer le client Prisma dans database et copier vers backend
RUN cd database && npm run db:generate
RUN cp -r /app/database/node_modules/@prisma /app/backend/node_modules/
RUN cp -r /app/database/node_modules/.prisma /app/backend/node_modules/

# Construire l'application backend
RUN cd backend && npm run build

# Exposer le port
EXPOSE 3000

# Démarrer l'application
WORKDIR /app/backend
CMD ["node", "dist/backend/src/configuration/serveur-principal.js"]