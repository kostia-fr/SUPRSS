# Frontend SUPRSS - Next.js Dockerfile
FROM node:18-alpine AS base

# Installation des dépendances uniquement quand nécessaire
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copier les fichiers de package
COPY package.json package-lock.json* ./
RUN npm ci --only=production

# Rebuild du code source uniquement quand nécessaire
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Variables d'environnement pour le build
ARG NEXT_PUBLIC_API_URL=http://localhost:3000
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

# Build de l'application Next.js
RUN npm run build

# Image de production avec uniquement les fichiers nécessaires
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production

# Créer un utilisateur non-root
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copier les fichiers publics
COPY --from=builder /app/public ./public

# Définir les bonnes permissions pour les fichiers de cache Next.js
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Copier les fichiers de build depuis le stage builder
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

# Exposer le port 3001 pour éviter les conflits avec le backend
EXPOSE 3001

ENV PORT=3001
ENV HOSTNAME="0.0.0.0"

# Commande pour démarrer l'application
CMD ["node", "server.js"]