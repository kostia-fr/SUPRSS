import { withAuth } from './auth';
import type {
  UtilisateurProfil,
  EspaceTravail,
  SourceDonnees,
  Article,
  MessageDiscussion,
  CommentaireArticle,
  InvitationCollaboration,
  RoleCollaborateur,
  MembreEspace,
  ReponseConnexion,
  ReponseActualisationRSS,
} from './types';

const BASE = process.env.NEXT_PUBLIC_API_URL!;

// API conforme à l'architecture backend refactorisée
export const api = {
  // ---- SÉCURITÉ/AUTHENTIFICATION
  async inscrireUtilisateur(email: string, motDePasse: string, nom?: string) {
    const r = await fetch(`${BASE}/api/v1/securite/inscription`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        email, 
        motDePasse, 
        nom: nom || 'Utilisateur' 
      }),
    });
    if (!r.ok) {
      const errorText = await r.text();
      throw new Error(`Inscription échouée (${r.status}): ${errorText}`);
    }
    return r.json() as Promise<UtilisateurProfil>;
  },

  async connecterUtilisateur(email: string, motDePasse: string) {
    const r = await fetch(`${BASE}/api/v1/securite/connexion`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, motDePasse }),
    });
    if (!r.ok) {
      const errorText = await r.text();
      throw new Error(`Connexion échouée (${r.status}): ${errorText}`);
    }
    return r.json() as Promise<ReponseConnexion>;
  },

  async obtenirProfil(token: string) {
    const r = await fetch(`${BASE}/api/v1/securite/profil`, { 
      headers: withAuth({}, token) 
    });
    if (!r.ok) throw new Error('Récupération du profil échouée');
    return r.json() as Promise<UtilisateurProfil>;
  },

  // ---- ESPACES DE TRAVAIL
  async listerEspaces(token: string) {
    const r = await fetch(`${BASE}/api/v1/espaces`, { 
      headers: withAuth({}, token) 
    });
    if (!r.ok) throw new Error('Récupération des espaces échouée');
    return r.json() as Promise<EspaceTravail[]>;
  },

  async obtenirEspace(token: string, espaceId: number) {
    const r = await fetch(`${BASE}/api/v1/espaces/${espaceId}`, {
      headers: withAuth({}, token)
    });
    if (!r.ok) throw new Error('Récupération de l\'espace échouée');
    return r.json() as Promise<EspaceTravail>;
  },

  async creerEspace(
    token: string,
    data: { nom: string; description?: string; modePartage?: boolean },
  ) {
    const r = await fetch(`${BASE}/api/v1/espaces`, {
      method: 'POST',
      headers: withAuth({ 'Content-Type': 'application/json' }, token),
      body: JSON.stringify(data),
    });
    if (!r.ok) throw new Error('Création d\'espace échouée');
    return r.json() as Promise<EspaceTravail>;
  },

  async supprimerEspace(token: string, espaceId: number) {
    const r = await fetch(`${BASE}/api/v1/espaces/${espaceId}`, {
      method: 'DELETE',
      headers: withAuth({}, token),
    });
    if (!r.ok) throw new Error('Suppression d\'espace échouée');
    return r.json();
  },

  async exporterEspaces(token: string, format: 'json' | 'opml' | 'csv' = 'json') {
    const r = await fetch(`${BASE}/api/v1/espaces/exporter?format=${format}`, {
      headers: withAuth({}, token),
    });
    if (!r.ok) throw new Error('Export des espaces échoué');
    return r.blob();
  },

  async importerEspaces(token: string, file: File) {
    const fd = new FormData();
    fd.append('file', file);
    const r = await fetch(`${BASE}/api/v1/espaces/importer`, {
      method: 'POST',
      headers: withAuth({}, token),
      body: fd,
    });
    if (!r.ok) throw new Error('Import des espaces échoué');
    return r.json();
  },

  // ---- FLUX DE DONNÉES (SOURCES RSS)
  async listerSourcesParEspace(token: string, espaceId: number) {
    const r = await fetch(`${BASE}/api/v1/flux-donnees?espaceId=${espaceId}`, {
      headers: withAuth({}, token),
    });
    if (!r.ok) throw new Error('Récupération des sources échouée');
    return r.json() as Promise<SourceDonnees[]>;
  },

  async creerSource(
    token: string,
    data: {
      espaceId: number;
      titreFeed: string;
      urlFeed: string;
      descriptionFeed?: string;
      categorieFeed?: string;
      frequenceMiseAJour?: string;
    },
  ) {
    const r = await fetch(`${BASE}/api/v1/flux-donnees`, {
      method: 'POST',
      headers: withAuth({ 'Content-Type': 'application/json' }, token),
      body: JSON.stringify(data),
    });
    if (!r.ok) throw new Error('Création de source échouée');
    return r.json() as Promise<SourceDonnees>;
  },

  async supprimerSource(token: string, sourceId: number) {
    const r = await fetch(`${BASE}/api/v1/flux-donnees/${sourceId}`, {
      method: 'DELETE',
      headers: withAuth({}, token),
    });
    if (!r.ok) throw new Error('Suppression de source échouée');
    return r.json();
  },

  // Import/Export
  async exporterFlux(token: string, format: 'opml' | 'json' | 'csv' = 'opml') {
    const r = await fetch(`${BASE}/api/v1/flux/export?format=${format}`, {
      headers: withAuth({}, token),
    });
    if (!r.ok) throw new Error('Export échoué');
    
    const data = await r.json();
    
    // Créer un blob et télécharger le fichier
    const blob = new Blob([data.contenu], { 
      type: format === 'json' ? 'application/json' : 
            format === 'csv' ? 'text/csv' : 
            'application/xml' 
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = data.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    return true;
  },

  async importerFlux(token: string, espaceId: number, fichier: File, format?: 'opml' | 'json' | 'csv') {
    const formData = new FormData();
    formData.append('fichier', fichier);
    formData.append('espaceId', espaceId.toString());
    if (format) {
      formData.append('format', format);
    }

    const r = await fetch(`${BASE}/api/v1/flux/import`, {
      method: 'POST',
      headers: withAuth({}, token),
      body: formData,
    });
    
    if (!r.ok) throw new Error('Import échoué');
    return r.json();
  },

  async previsualiserImport(token: string, fichier: File, format?: 'opml' | 'json' | 'csv') {
    const formData = new FormData();
    formData.append('fichier', fichier);
    if (format) {
      formData.append('format', format);
    }

    const r = await fetch(`${BASE}/api/v1/flux/import/preview`, {
      method: 'POST',
      headers: withAuth({}, token),
      body: formData,
    });
    
    if (!r.ok) throw new Error('Prévisualisation échouée');
    return r.json();
  },

  async actualiserSource(token: string, sourceId: number) {
    const r = await fetch(`${BASE}/api/v1/flux-donnees/${sourceId}/actualiser`, {
      method: 'POST',
      headers: withAuth({}, token),
    });
    if (!r.ok) throw new Error('Actualisation de source échouée');
    return r.json() as Promise<ReponseActualisationRSS>;
  },

  // ---- COLLABORATIONS/INVITATIONS
  async inviterMembre(
    token: string,
    data: { espaceId: number; email: string; role: RoleCollaborateur },
  ) {
    const r = await fetch(`${BASE}/api/v1/collaborations/espaces/${data.espaceId}/invitations`, {
      method: 'POST',
      headers: withAuth({ 'Content-Type': 'application/json' }, token),
      body: JSON.stringify({ email: data.email, role: data.role }),
    });
    if (!r.ok) throw new Error('Invitation échouée');
    return r.json();
  },

  async listerInvitations(token: string) {
    const r = await fetch(`${BASE}/api/v1/collaborations/invitations/utilisateur`, { 
      headers: withAuth({}, token) 
    });
    if (!r.ok) throw new Error('Récupération des invitations échouée');
    return r.json() as Promise<InvitationCollaboration[]>;
  },

  async accepterInvitation(token: string, invitationId: number) {
    const r = await fetch(`${BASE}/api/v1/collaborations/invitations/${invitationId}/accepter`, {
      method: 'POST',
      headers: withAuth({}, token),
    });
    if (!r.ok) throw new Error('Acceptation d\'invitation échouée');
    return r.json();
  },

  async refuserInvitation(token: string, invitationId: number) {
    const r = await fetch(`${BASE}/api/v1/collaborations/invitations/${invitationId}/refuser`, {
      method: 'POST',
      headers: withAuth({}, token),
    });
    if (!r.ok) throw new Error('Refus d\'invitation échoué');
    return r.json();
  },

  // ---- ARTICLES/CONTENUS
  async listerArticles(
    token: string,
    params: {
      espaceId: number;
      sourceId?: number;
      categorie?: string;
      lu?: boolean;
      favori?: boolean;
      recherche?: string;
      limite?: number;
    },
  ) {
    const usp = new URLSearchParams();
    usp.set('espaceId', String(params.espaceId));
    if (params.sourceId) usp.set('sourceId', String(params.sourceId));
    if (params.categorie) usp.set('categorie', params.categorie);
    if (typeof params.lu === 'boolean') usp.set('lu', String(params.lu));
    if (typeof params.favori === 'boolean') usp.set('favori', String(params.favori));
    if (params.recherche) usp.set('q', params.recherche);
    if (params.limite) usp.set('limite', String(params.limite));
    
    const r = await fetch(`${BASE}/api/v1/contenus/articles/filtres?${usp.toString()}`, {
      headers: withAuth({}, token),
    });
    if (!r.ok) throw new Error('Récupération des articles échouée');
    return r.json() as Promise<Article[]>;
  },

  async marquerLu(token: string, articleId: number, estLu: boolean = true) {
    const r = await fetch(`${BASE}/api/v1/contenus/articles/${articleId}/lecture`, {
      method: 'PATCH',
      headers: withAuth({ 'Content-Type': 'application/json' }, token),
      body: JSON.stringify({ estLu }),
    });
    if (!r.ok) {
      const errorText = await r.text();
      throw new Error(`Marquage de lecture échoué (${r.status}): ${errorText}`);
    }
    return r.json();
  },

  async marquerFavori(token: string, articleId: number) {
    const r = await fetch(`${BASE}/api/v1/contenus/articles/${articleId}/favori`, {
      method: 'POST',
      headers: withAuth({}, token),
    });
    if (!r.ok) {
      const errorText = await r.text();
      throw new Error(`Marquage favori échoué (${r.status}): ${errorText}`);
    }
    return r.json();
  },

  // ---- DISCUSSIONS/MESSAGES
  async listerMessages(token: string, espaceId: number) {
    const r = await fetch(`${BASE}/api/v1/discussions/espaces/${espaceId}/messages`, {
      headers: withAuth({}, token),
    });
    if (!r.ok) throw new Error('Récupération des messages échouée');
    return r.json() as Promise<MessageDiscussion[]>;
  },

  async envoyerMessage(token: string, espaceId: number, contenu: string) {
    const r = await fetch(`${BASE}/api/v1/discussions/espaces/${espaceId}/messages`, {
      method: 'POST',
      headers: withAuth({ 'Content-Type': 'application/json' }, token),
      body: JSON.stringify({ contenu }),
    });
    if (!r.ok) throw new Error('Envoi de message échoué');
    return r.json();
  },

  // ---- COMMENTAIRES
  async listerCommentaires(token: string, articleId: number) {
    const r = await fetch(`${BASE}/api/v1/discussions/articles/${articleId}/commentaires`, {
      headers: withAuth({}, token),
    });
    if (!r.ok) throw new Error('Récupération des commentaires échouée');
    return r.json() as Promise<CommentaireArticle[]>;
  },

  async ajouterCommentaire(token: string, articleId: number, contenu: string) {
    const r = await fetch(`${BASE}/api/v1/discussions/articles/${articleId}/commentaires`, {
      method: 'POST',
      headers: withAuth({ 'Content-Type': 'application/json' }, token),
      body: JSON.stringify({ contenuCommentaire: contenu }),
    });
    if (!r.ok) throw new Error('Ajout de commentaire échoué');
    return r.json();
  },
};
