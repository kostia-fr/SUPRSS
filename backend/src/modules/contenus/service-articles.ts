import { Injectable } from '@nestjs/common';
import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';

@Injectable()
export class ServiceArticles {
  constructor(private readonly gestionnaireBDD: GestionnairePrismaService) {}

  async marquerCommeLu(utilisateurId: number, articleId: number, statutLecture: boolean) {
    return this.gestionnaireBDD.statutArticle.upsert({
      where: { utilisateurId_articleId: { utilisateurId, articleId } },
      update: { estLu: statutLecture },
      create: { utilisateurId, articleId, estLu: statutLecture, estFavori: false },
    });
  }

  async basculerFavori(utilisateurId: number, articleId: number) {
    const statutExistant = await this.gestionnaireBDD.statutArticle.findUnique({
      where: { utilisateurId_articleId: { utilisateurId, articleId } },
    });

    return this.gestionnaireBDD.statutArticle.upsert({
      where: { utilisateurId_articleId: { utilisateurId, articleId } },
      update: { estFavori: !statutExistant?.estFavori },
      create: { utilisateurId, articleId, estLu: false, estFavori: true },
    });
  }

  async obtenirArticlesEspace(espaceId: number, utilisateurId: number, filtres?: {
    seulementsNonLus?: boolean;
    seulementFavoris?: boolean;
    limite?: number;
    decalage?: number;
  }) {
    const conditions = {
      source: { espaceId },
      ...(filtres?.seulementsNonLus && {
        statutsLecture: {
          none: { utilisateurId, estLu: true }
        }
      }),
      ...(filtres?.seulementFavoris && {
        statutsLecture: {
          some: { utilisateurId, estFavori: true }
        }
      }),
    };

    const articles = await this.gestionnaireBDD.articleContenu.findMany({
      where: conditions,
      include: {
        source: true,
        statutsLecture: {
          where: { utilisateurId },
          select: { estLu: true, estFavori: true }
        }
      },
      orderBy: { datePublication: 'desc' },
      take: filtres?.limite || 50,
      skip: filtres?.decalage || 0,
    });

    // Transformer les données pour le frontend
    return articles.map(article => {
      const statutUtilisateur = article.statutsLecture?.[0];
      return {
        ...article,
        statutLecture: statutUtilisateur?.estLu || false,
        marquerFavori: statutUtilisateur?.estFavori || false,
        sourceDonnees: {
          id: article.source.id,
          titreFeed: article.source.titreFeed,
          categorieFeed: article.source.categorieFeed,
        },
        statutsLecture: undefined,
      };
    });
  }

  async obtenirArticlesSource(sourceId: number, utilisateurId: number) {
    const articles = await this.gestionnaireBDD.articleContenu.findMany({
      where: { sourceId },
      include: {
        source: true,
        statutsLecture: {
          where: { utilisateurId },
          select: { estLu: true, estFavori: true }
        }
      },
      orderBy: { datePublication: 'desc' },
    });

    // Transformer les données pour le frontend
    return articles.map(article => {
      const statutUtilisateur = article.statutsLecture?.[0];
      return {
        ...article,
        statutLecture: statutUtilisateur?.estLu || false,
        marquerFavori: statutUtilisateur?.estFavori || false,
        sourceDonnees: {
          id: article.source.id,
          titreFeed: article.source.titreFeed,
          categorieFeed: article.source.categorieFeed,
        },
        statutsLecture: undefined,
      };
    });
  }

  async obtenirArticlesFiltres(parametres: {
    utilisateurId: number;
    espaceId: number;
    sourceId?: number;
    categorie?: string;
    estLu?: boolean;
    estFavori?: boolean;
    recherche?: string;
    limite?: number;
    curseur?: number;
  }) {
    const conditions: any = {
      source: { espaceId: parametres.espaceId },
    };

    if (parametres.sourceId) {
      conditions.sourceId = parametres.sourceId;
    }

    if (parametres.categorie) {
      conditions.source.categorieFeed = parametres.categorie;
    }

    if (parametres.recherche && parametres.recherche.trim().length >= 2) {
      const termeRecherche = parametres.recherche.trim();
      conditions.OR = [
        { titreArticle: { contains: termeRecherche, mode: 'insensitive' } },
        { resumeArticle: { contains: termeRecherche, mode: 'insensitive' } },
        { auteurArticle: { contains: termeRecherche, mode: 'insensitive' } },
        { texteArticle: { contains: termeRecherche, mode: 'insensitive' } },
      ];
    }

    if (typeof parametres.estLu === 'boolean') {
      if (parametres.estLu) {
        conditions.statutsLecture = { some: { utilisateurId: parametres.utilisateurId, estLu: true } };
      } else {
        conditions.statutsLecture = { none: { utilisateurId: parametres.utilisateurId, estLu: true } };
      }
    }

    if (parametres.estFavori) {
      conditions.statutsLecture = {
        ...conditions.statutsLecture,
        some: { utilisateurId: parametres.utilisateurId, estFavori: true }
      };
    }

    const articles = await this.gestionnaireBDD.articleContenu.findMany({
      where: conditions,
      include: {
        source: true,
        statutsLecture: {
          where: { utilisateurId: parametres.utilisateurId },
          select: { estLu: true, estFavori: true }
        }
      },
      orderBy: { datePublication: 'desc' },
      take: parametres.limite || 20,
      skip: parametres.curseur || 0,
    });

    // Transformer les données pour le frontend
    return articles.map(article => {
      const statutUtilisateur = article.statutsLecture?.[0];
      return {
        ...article,
        statutLecture: statutUtilisateur?.estLu || false,
        marquerFavori: statutUtilisateur?.estFavori || false,
        sourceDonnees: {
          id: article.source.id,
          titreFeed: article.source.titreFeed,
          categorieFeed: article.source.categorieFeed,
        },
        statutsLecture: undefined, // Supprimer pour éviter la confusion
      };
    });
  }
}