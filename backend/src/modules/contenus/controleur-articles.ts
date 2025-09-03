import { Controller, Get, Post, Patch, Body, UseGuards, Request, Param, Query } from '@nestjs/common';
import { ServiceArticles } from './service-articles';
import { GardeJwt } from '../securite/garde-jwt';

@Controller('api/v1/contenus')
@UseGuards(GardeJwt)
export class ControleurArticles {
  constructor(private readonly serviceArticles: ServiceArticles) {}

  @Get('articles')
  async obtenirArticles(
    @Request() requete,
    @Query('espaceId') espaceId: string,
    @Query('nonLus') nonLus?: string,
    @Query('favoris') favoris?: string,
    @Query('limite') limite?: string,
    @Query('decalage') decalage?: string
  ) {
    return this.serviceArticles.obtenirArticlesEspace(
      parseInt(espaceId),
      requete.user.userId,
      {
        seulementsNonLus: nonLus === 'true',
        seulementFavoris: favoris === 'true',
        limite: limite ? parseInt(limite) : undefined,
        decalage: decalage ? parseInt(decalage) : undefined,
      }
    );
  }

  @Patch('articles/:articleId/lecture')
  async marquerLecture(
    @Request() requete,
    @Param('articleId') articleId: string,
    @Body() donnees: { estLu: boolean }
  ) {
    return this.serviceArticles.marquerCommeLu(
      requete.user.userId,
      parseInt(articleId),
      donnees.estLu
    );
  }

  @Post('articles/:articleId/favori')
  async basculerFavori(@Request() requete, @Param('articleId') articleId: string) {
    return this.serviceArticles.basculerFavori(requete.user.userId, parseInt(articleId));
  }

  @Get('sources/:sourceId/articles')
  async obtenirArticlesSource(
    @Request() requete,
    @Param('sourceId') sourceId: string
  ) {
    return this.serviceArticles.obtenirArticlesSource(parseInt(sourceId), requete.user.userId);
  }

  @Get('articles/filtres')
  async obtenirArticlesFiltres(
    @Request() requete,
    @Query('espaceId') espaceId: string,
    @Query('sourceId') sourceId?: string,
    @Query('categorie') categorie?: string,
    @Query('lu') lu?: 'true' | 'false',
    @Query('favori') favori?: 'true' | 'false',
    @Query('q') recherche?: string,
    @Query('limite') limite = '20',
    @Query('curseur') curseur?: string
  ) {
    return this.serviceArticles.obtenirArticlesFiltres({
      utilisateurId: requete.user.userId,
      espaceId: parseInt(espaceId),
      sourceId: sourceId ? parseInt(sourceId) : undefined,
      categorie,
      estLu: typeof lu === 'string' ? lu === 'true' : undefined,
      estFavori: typeof favori === 'string' ? favori === 'true' : undefined,
      recherche: recherche?.trim(),
      limite: parseInt(limite),
      curseur: curseur ? parseInt(curseur) : undefined,
    });
  }
}