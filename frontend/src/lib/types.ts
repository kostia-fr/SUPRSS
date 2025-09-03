// Types conformes à l'architecture backend refactorisée
export type RoleCollaborateur = 'PROPRIETAIRE' | 'COLLABORATEUR_SIMPLE' | 'LECTEUR_SEUL';

export type UtilisateurProfil = {
  id: number;
  adresseEmail: string;
  nomComplet: string | null;
  parametresUtilisateur: Record<string, any>;
  dateCreation: string;
};

export type EspaceTravail = {
  id: number;
  nom: string;
  descriptionEspace?: string | null;
  modePartage: boolean;
  proprietaireId: number;
  dateCreation: string;
  dateMiseAJour: string;
  membresEspace?: Array<{ 
    utilisateurId: number; 
    roleUtilisateur: RoleCollaborateur;
    espaceId: number;
  }>;
};

export type SourceDonnees = {
  id: number;
  titreFeed: string;
  urlFeed: string;
  descriptionFeed?: string | null;
  categorieFeed?: string | null;
  frequenceMiseAJour?: string | null;
  statutSource: 'ACTIF' | 'INACTIF';
  espaceId: number;
  dateCreation: string;
  dateMiseAJour: string;
};

export type Article = {
  id: number;
  sourceId: number;
  identifiantUnique: string | null;
  urlArticle: string;
  titreArticle: string;
  auteurArticle?: string | null;
  resumeArticle?: string | null;
  texteArticle?: string | null;
  datePublication?: string | null;
  statutLecture?: boolean;
  marquerFavori?: boolean;
  sourceDonnees?: { 
    id: number; 
    titreFeed: string; 
    categorieFeed?: string | null;
  };
};

export type MessageDiscussion = {
  id: number;
  espaceId: number;
  utilisateurId: number;
  contenuMessage: string;
  dateCreation: string;
  utilisateur?: { 
    id: number; 
    adresseEmail: string; 
    nomComplet?: string | null;
  };
};

export type CommentaireArticle = {
  id: number;
  articleId: number;
  utilisateurId: number;
  contenuCommentaire: string;
  dateCreation: string;
  utilisateur?: { 
    id: number; 
    adresseEmail: string; 
    nomComplet?: string | null;
  };
};

export type InvitationCollaboration = {
  id: number;
  adresseEmailInvite: string;
  roleUtilisateur: RoleCollaborateur;
  espaceId: number;
  espaceTravail?: { id: number; nom: string };
  dateCreation: string;
  statutInvitation: 'EN_ATTENTE' | 'ACCEPTEE' | 'REFUSEE';
};

export type MembreEspace = {
  utilisateurId: number;
  espaceId: number;
  roleUtilisateur: RoleCollaborateur;
  utilisateur?: { 
    id: number; 
    adresseEmail: string; 
    nomComplet?: string | null;
  };
};

// Réponses d'authentification
export type ReponseConnexion = {
  jeton_acces: string;
  utilisateur: UtilisateurProfil;
};

export type ReponseActualisationRSS = {
  ajoutés: number;
  totalArticlesSource: number;
};

