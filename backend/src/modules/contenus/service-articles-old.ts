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

    return this.gestionnaireBDD.articleContenu.findMany({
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
  }

  async obtenirArticlesSource(sourceId: number, utilisateurId: number) {
    return this.gestionnaireBDD.articleContenu.findMany({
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

    if (parametres.recherche) {
      conditions.OR = [
        { titreArticle: { contains: parametres.recherche, mode: 'insensitive' } },
        { resumeArticle: { contains: parametres.recherche, mode: 'insensitive' } },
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

    return this.gestionnaireBDD.articleContenu.findMany({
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
  }
}