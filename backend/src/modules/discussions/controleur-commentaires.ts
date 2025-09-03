import { Controller, Get, Post, Put, Delete, Body, UseGuards, Request, Param, Query } from '@nestjs/common';
import { ServiceCommentaires } from './service-commentaires';
import { GardeJwt } from '../securite/garde-jwt';

@Controller('api/v1/discussions')
@UseGuards(GardeJwt)
export class ControleurCommentaires {
  constructor(private readonly serviceCommentaires: ServiceCommentaires) {}

  @Post('articles/:articleId/commentaires')
  async creerCommentaire(
    @Request() requete,
    @Param('articleId') articleId: string,
    @Body() donnees: { contenu: string }
  ) {
    return this.serviceCommentaires.creerCommentaire(
      requete.user.userId,
      parseInt(articleId),
      donnees.contenu
    );
  }

  @Get('articles/:articleId/commentaires')
  async obtenirCommentaires(@Param('articleId') articleId: string) {
    return this.serviceCommentaires.obtenirCommentairesArticle(parseInt(articleId));
  }

  @Put('commentaires/:commentaireId')
  async modifierCommentaire(
    @Request() requete,
    @Param('commentaireId') commentaireId: string,
    @Body() donnees: { contenu: string }
  ) {
    return this.serviceCommentaires.modifierCommentaire(
      parseInt(commentaireId),
      requete.user.userId,
      donnees.contenu
    );
  }

  @Delete('commentaires/:commentaireId')
  async supprimerCommentaire(@Request() requete, @Param('commentaireId') commentaireId: string) {
    return this.serviceCommentaires.supprimerCommentaire(
      parseInt(commentaireId),
      requete.user.userId
    );
  }

  @Get('commentaires/article/:articleId/liste')
  async listerCommentaires(
    @Param('articleId') articleId: string,
    @Query('limite') limite = '50',
    @Query('curseur') curseur?: string
  ) {
    return this.serviceCommentaires.obtenirCommentairesArticle(
      parseInt(articleId)
    );
  }
}