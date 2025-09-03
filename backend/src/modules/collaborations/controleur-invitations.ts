import { Controller, Post, Get, Delete, Body, UseGuards, Request, Param } from '@nestjs/common';
import { ServiceInvitations } from './service-invitations';
import { GardeJwt } from '../securite/garde-jwt';
import type { RoleCollaborateur } from '@prisma/client';

@Controller('api/v1/collaborations')
@UseGuards(GardeJwt)
export class ControleurInvitations {
  constructor(private readonly serviceInvitations: ServiceInvitations) {}

  @Post('espaces/:espaceId/invitations')
  async creerInvitation(
    @Request() requete,
    @Param('espaceId') espaceId: string,
    @Body() donnees: { email: string; role: RoleCollaborateur }
  ) {
    return this.serviceInvitations.creerInvitation(
      parseInt(espaceId),
      donnees.email,
      donnees.role
    );
  }

  @Get('espaces/:espaceId/invitations')
  async obtenirInvitations(@Param('espaceId') espaceId: string) {
    return this.serviceInvitations.obtenirInvitationsEspace(parseInt(espaceId));
  }

  @Delete('invitations/:invitationId')
  async supprimerInvitation(@Param('invitationId') invitationId: string) {
    return this.serviceInvitations.supprimerInvitation(parseInt(invitationId));
  }

  @Get('invitations/utilisateur')
  async obtenirMesInvitations(@Request() requete) {
    return this.serviceInvitations.obtenirInvitationsPourUtilisateur(requete.user.email);
  }

  @Post('invitations/:invitationId/accepter')
  async accepterInvitation(@Request() requete, @Param('invitationId') invitationId: string) {
    return this.serviceInvitations.accepterInvitation(
      requete.user.userId,
      parseInt(invitationId),
      requete.user.email
    );
  }

  @Post('invitations/:invitationId/refuser')
  async refuserInvitation(@Request() requete, @Param('invitationId') invitationId: string) {
    return this.serviceInvitations.refuserInvitation(
      requete.user.email,
      parseInt(invitationId)
    );
  }
}