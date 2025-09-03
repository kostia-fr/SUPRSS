import { Controller, Get, Post, Body, UseGuards, Request, Param, Query } from '@nestjs/common';
import { ServiceMessages } from './service-messages';
import { GardeJwt } from '../securite/garde-jwt';

@Controller('api/v1/discussions')
@UseGuards(GardeJwt)
export class ControleurMessages {
  constructor(private readonly serviceMessages: ServiceMessages) {}

  @Post('espaces/:espaceId/messages')
  async envoyerMessage(
    @Request() requete,
    @Param('espaceId') espaceId: string,
    @Body() donnees: { contenu: string }
  ) {
    return this.serviceMessages.envoyerMessage(
      requete.user.userId,
      parseInt(espaceId),
      donnees.contenu
    );
  }

  @Get('espaces/:espaceId/messages')
  async obtenirMessages(
    @Param('espaceId') espaceId: string,
    @Query('limite') limite?: string,
    @Query('decalage') decalage?: string
  ) {
    return this.serviceMessages.obtenirMessagesEspace(
      parseInt(espaceId),
      limite ? parseInt(limite) : undefined,
      decalage ? parseInt(decalage) : undefined
    );
  }
}