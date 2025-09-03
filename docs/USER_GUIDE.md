# SUPRSS - Guide utilisateur

## Introduction

SUPRSS est votre nouvelle plateforme de gestion de flux RSS développée par InfoFlux Pro. Cette application vous permet de centraliser, organiser et partager vos sources d'information préférées dans un environnement moderne et collaboratif.

## Accès à l'application

### URL d'accès
- **Application**: http://localhost:5173
- **Environnement de production**: [URL fournie par l'administrateur]

### Première connexion

#### Création de compte
1. Accédez à la page d'accueil
2. Cliquez sur "Commencer maintenant"
3. Cliquez sur "Créer un compte"
4. Renseignez vos informations:
   - Adresse email
   - Mot de passe sécurisé
5. Validez votre inscription

#### Connexion avec Google
1. Sur la page de connexion
2. Cliquez sur le bouton "Google"
3. Autorisez l'accès à votre compte Google
4. Vous êtes automatiquement connecté

## Interface principale

### Page d'accueil
La page d'accueil présente:
- **En-tête**: Logo SUPRSS avec navigation
- **Fonctionnalités**: Présentation des capacités
- **Call-to-action**: Accès rapide à l'inscription

### Tableau de bord
Après connexion, vous accédez à vos espaces de travail:
- **Liste des espaces**: Vos espaces personnels et partagés
- **Création rapide**: Bouton "Nouvel Espace"
- **Statistiques**: Nombre d'espaces et informations

## Gestion des espaces de travail

### Créer un espace de travail
1. Cliquez sur "Nouvel Espace"
2. Renseignez:
   - **Nom**: Titre de votre espace (ex: "Actualités Tech")
   - **Description**: Objectif de cet espace (optionnel)
3. Cliquez sur "Créer l'espace"

### Navigation dans un espace
Chaque espace contient 3 onglets principaux:

#### 1. Onglet Articles
Interface principale de lecture:
- **Barre de recherche**: Recherche full-text dans vos articles
- **Filtres avancés**:
  - Source RSS spécifique
  - Articles lus/non lus
  - Catégories
  - Articles favoris
- **Liste d'articles**: Affichage moderne avec:
  - Titre cliquable vers l'article original
  - Résumé si disponible
  - Source et date de publication
  - Boutons d'action (Lu/Favori)

#### 2. Onglet Sources
Gestion de vos flux RSS:
- **Ajout de source**:
  - URL du flux RSS
  - Titre personnalisé
  - Description
  - Catégorie
- **Liste des sources**: Chaque source affiche:
  - Informations du flux
  - Statut (Actif/Erreur)
  - Bouton "Actualiser"
  - Bouton "Supprimer"
- **Import/Export**: Bouton pour gérer vos données
- **Section partage**: Gestion des membres

#### 3. Onglet Discussions
Chat temps réel:
- **Historique**: Messages précédents persistants
- **Zone de saisie**: Envoi de nouveaux messages
- **Participants**: Membres actifs de l'espace

## Fonctionnalités avancées

### Recherche et filtrage
1. **Recherche globale**: Tapez dans la barre de recherche
   - Minimum 2 caractères
   - Recherche dans titres et contenus
   - Résultats instantanés

2. **Filtres combinables**:
   - **Par source**: Sélectionnez un flux spécifique
   - **Par statut**: Articles lus ou non lus
   - **Par catégorie**: Classification automatique
   - **Favoris**: Articles marqués comme favoris

### Gestion des articles
1. **Marquer comme lu/non lu**:
   - Cliquez sur le bouton de statut
   - Couleur verte = Lu
   - Couleur jaune = Non lu

2. **Ajouter aux favoris**:
   - Cliquez sur le bouton cœur
   - Couleur rose = Favori
   - Transparent = Non favori

### Import/Export de données

#### Exporter vos flux
1. Dans l'onglet Sources, cliquez "Import/Export"
2. Sélectionnez le format:
   - **OPML**: Format standard (compatible autres lecteurs RSS)
   - **JSON**: Format complet avec métadonnées
   - **CSV**: Pour analyse dans Excel
3. Prévisualisez le contenu
4. Téléchargez le fichier

#### Importer des flux
1. Cliquez "Import/Export"
2. Sélectionnez votre fichier (OPML/JSON/CSV)
3. Prévisualisez les flux à importer
4. Sélectionnez l'espace de destination
5. Confirmez l'import

### Collaboration

#### Inviter des membres
1. Dans un espace, section "Partage"
2. Saisissez l'email du collaborateur
3. Cliquez "Inviter"
4. La personne recevra une invitation

#### Rôles et permissions
- **Propriétaire**: Tous les droits (vous)
- **Collaborateur**: Peut ajouter des flux et commenter
- **Lecteur**: Consultation uniquement

## Conseils d'utilisation

### Organisation optimale
1. **Créez des espaces thématiques**:
   - "Actualités générales"
   - "Veille technologique" 
   - "Marchés financiers"
   - "Blogs personnels"

2. **Utilisez les catégories**:
   - Organisez vos sources par thème
   - Facilitez le filtrage
   - Améliorez la navigation

### Bonnes pratiques
1. **Gestion quotidienne**:
   - Consultez régulièrement vos articles
   - Marquez comme lu après lecture
   - Utilisez les favoris pour les articles importants

2. **Sources de qualité**:
   - Vérifiez la validité des URL RSS
   - Supprimez les sources inactives
   - Actualisez manuellement si nécessaire

3. **Collaboration efficace**:
   - Utilisez les discussions pour échanger
   - Partagez les articles importants
   - Définissez des règles d'équipe

## Résolution de problèmes

### Problèmes de connexion
- **Solution**: Vérifiez vos identifiants
- **OAuth échoue**: Autorisez les popups dans votre navigateur
- **Session expirée**: Reconnectez-vous

### Flux RSS non fonctionnels
- **URL invalide**: Vérifiez l'adresse du flux
- **Site inaccessible**: Le site source peut être temporairement indisponible
- **Format incorrect**: Tous les sites n'offrent pas de flux RSS

### Performance lente
- **Trop d'articles**: Utilisez les filtres pour réduire l'affichage
- **Recherche lente**: Soyez plus spécifique dans vos termes
- **Navigation lente**: Actualisez la page si nécessaire

## Raccourcis clavier

### Navigation générale
- **Ctrl + K**: Ouvrir la recherche rapide
- **Échap**: Fermer les modales
- **Tab**: Navigation clavier

### Gestion des articles
- **J/K**: Article suivant/précédent
- **L**: Marquer comme lu
- **F**: Ajouter/retirer des favoris
- **O**: Ouvrir l'article original

## Support technique

### Informations système
- **Navigateurs supportés**: Chrome 90+, Firefox 88+, Safari 14+
- **Résolution minimale**: 1024x768
- **Connexion**: Haut débit recommandé

### Contact support
- **Email**: support@infoflux-pro.com
- **Documentation**: Consultez cette aide
- **Feedback**: Utilisez le système de tickets intégré

## Foire aux questions

### Q: Puis-je utiliser SUPRSS hors ligne?
R: Non, SUPRSS nécessite une connexion internet pour synchroniser les flux RSS et accéder aux articles.

### Q: Combien de flux RSS puis-je ajouter?
R: Il n'y a pas de limite technique. Cependant, un trop grand nombre peut affecter les performances.

### Q: Mes données sont-elles sauvegardées?
R: Oui, toutes vos données sont automatiquement sauvegardées sur nos serveurs sécurisés.

### Q: Puis-je accéder à SUPRSS depuis mon mobile?
R: Oui, l'interface est responsive et s'adapte aux écrans mobiles.

### Q: Comment supprimer mon compte?
R: Contactez le support technique qui procédera à la suppression selon les conditions RGPD.

## Mises à jour et nouveautés

L'équipe InfoFlux Pro améliore continuellement SUPRSS. Les nouvelles fonctionnalités sont déployées automatiquement, sans interruption de service.

### Prochaines fonctionnalités prévues
- Notifications push pour nouveaux articles
- Thèmes personnalisables
- Intégration avec d'autres services (Slack, Teams)
- Application mobile native
- Analytics avancés

---

*Guide utilisateur SUPRSS v1.0 - InfoFlux Pro - Tous droits réservés*