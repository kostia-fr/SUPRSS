import { Injectable } from '@nestjs/common';
import { GestionnairePrismaService } from '../acces/gestionnaire-prisma.service';
import { StatutSource } from '@prisma/client';

@Injectable()
export class RequetesSourcesDonneesService {
  constructor(private readonly gestionnaireBDD: GestionnairePrismaService) {}

  async creerNouvelleSource(parametres: {
    espaceId: number;
    titreFeed: string;
    urlFeed: string;
    descriptionFeed?: string;
    categorieFeed?: string;
    frequenceMiseAJour?: string;
    statutSource?: StatutSource;
  }) {
    return this.gestionnaireBDD.sourceDonnees.create({
      data: {
        espaceId: parametres.espaceId,
        titreFeed: parametres.titreFeed,
        urlFeed: parametres.urlFeed,
        descriptionFeed: parametres.descriptionFeed,
        categorieFeed: parametres.categorieFeed,
        frequenceMiseAJour: parametres.frequenceMiseAJour,
        statutSource: parametres.statutSource ?? StatutSource.ACTIF,
      },
    });
  }

  async obtenirSourcesParEspace(espaceId: number) {
    return this.gestionnaireBDD.sourceDonnees.findMany({
      where: { espaceId },
      orderBy: { dateCreation: 'desc' },
    });
  }

  async obtenirSourceParId(sourceId: number) {
    return this.gestionnaireBDD.sourceDonnees.findUnique({ 
      where: { id: sourceId } 
    });
  }

  async obtenirSourceParUrl(espaceId: number, urlFeed: string) {
    return this.gestionnaireBDD.sourceDonnees.findUnique({
      where: {
        espaceId_urlFeed: { espaceId, urlFeed }
      }
    });
  }

  async mettreAJourSource(sourceId: number, modifications: {
    titreFeed?: string;
    descriptionFeed?: string;
    categorieFeed?: string;
    frequenceMiseAJour?: string;
    statutSource?: StatutSource;
  }) {
    return this.gestionnaireBDD.sourceDonnees.update({
      where: { id: sourceId },
      data: { ...modifications },
    });
  }

  async mettreAJourDateRecuperation(sourceId: number) {
    return this.gestionnaireBDD.sourceDonnees.update({
      where: { id: sourceId },
      data: { derniereRecuperation: new Date() },
    });
  }

  async supprimerSourceComplete(sourceId: number) {
    const articles = await this.gestionnaireBDD.articleContenu.findMany({
      where: { sourceId },
      select: { id: true },
    });
    const idsArticles = articles.map(article => article.id);

    if (idsArticles.length > 0) {
      await this.gestionnaireBDD.commentaireArticle.deleteMany({ where: { articleId: { in: idsArticles } } });
      await this.gestionnaireBDD.statutArticle.deleteMany({ where: { articleId: { in: idsArticles } } });
      await this.gestionnaireBDD.articleContenu.deleteMany({ where: { id: { in: idsArticles } } });
    }

    return this.gestionnaireBDD.sourceDonnees.delete({ where: { id: sourceId } });
  }

  async ajouterArticlesEnLot(donneesArticles: Array<{
    sourceId: number;
    identifiantUnique?: string | null;
    urlArticle: string;
    titreArticle: string;
    auteurArticle?: string | null;
    datePublication?: Date | null;
    resumeArticle?: string | null;
    texteArticle?: string | null;
  }>) {
    if (donneesArticles.length === 0) return;
    
    await this.gestionnaireBDD.articleContenu.createMany({ 
      data: donneesArticles, 
      skipDuplicates: true 
    });
  }

  async compterArticlesSource(sourceId: number): Promise<number> {
    return this.gestionnaireBDD.articleContenu.count({ 
      where: { sourceId } 
    });
  }

  async obtenirToutesLesSources() {
    return this.gestionnaireBDD.sourceDonnees.findMany({
      select: { id: true, titreFeed: true, urlFeed: true, frequenceMiseAJour: true },
    });
  }
}