import { 
  Controller, 
  Post, 
  Get, 
  Delete, 
  Body, 
  UseGuards, 
  Request, 
  Param, 
  Patch,
  Query,
  UseInterceptors,
  UploadedFile,
  Res
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import { ServiceEspaces } from './service-espaces';
import { GardeJwt } from '../securite/garde-jwt';
import { RoleCollaborateur } from '@prisma/client';

@Controller('api/v1/espaces')
@UseGuards(GardeJwt)
export class ControleurEspaces {
  constructor(private readonly serviceEspaces: ServiceEspaces) {}

  @Post()
  async creerEspace(
    @Request() requete,
    @Body() donnees: { nom: string; description?: string; modePartage?: boolean }
  ) {
    return this.serviceEspaces.creerEspace(
      requete.user.userId,
      donnees.nom,
      donnees.description,
      donnees.modePartage
    );
  }

  @Get()
  async obtenirEspaces(@Request() requete) {
    return this.serviceEspaces.obtenirEspacesUtilisateur(requete.user.userId);
  }

  @Get('export')
  async exporterEspaces(
    @Request() requete,
    @Query('format') format: 'json' | 'opml' | 'csv' = 'json',
    @Res() reponse: Response
  ) {
    const resultat = await this.serviceEspaces.exporterEspaces(requete.user.userId, format);
    
    reponse.set({
      'Content-Type': resultat.typeContenu,
      'Content-Disposition': `attachment; filename="${resultat.nomFichier}"`,
    });
    
    reponse.send(resultat.buffer);
  }

  @Post('import')
  @UseInterceptors(FileInterceptor('fichier'))
  async importerEspaces(@Request() requete, @UploadedFile() fichier: Express.Multer.File) {
    return this.serviceEspaces.importerEspaces(requete.user.userId, fichier);
  }

  @Get(':espaceId')
  async obtenirEspace(@Request() requete, @Param('espaceId') espaceId: string) {
    return this.serviceEspaces.obtenirEspace(parseInt(espaceId), requete.user.userId);
  }

  @Get(':espaceId/membres')
  async obtenirMembres(@Request() requete, @Param('espaceId') espaceId: string) {
    return this.serviceEspaces.obtenirMembres(parseInt(espaceId), requete.user.userId);
  }

  @Post(':espaceId/membres')
  async ajouterMembre(
    @Request() requete,
    @Param('espaceId') espaceId: string,
    @Body() donnees: { utilisateurId: number; role: RoleCollaborateur }
  ) {
    return this.serviceEspaces.ajouterMembre(
      parseInt(espaceId),
      requete.user.userId,
      donnees.utilisateurId,
      donnees.role
    );
  }

  @Patch(':espaceId/membres/:membreId/role')
  async modifierRoleMembre(
    @Request() requete,
    @Param('espaceId') espaceId: string,
    @Param('membreId') membreId: string,
    @Body() donnees: { role: RoleCollaborateur }
  ) {
    return this.serviceEspaces.modifierRoleMembre(
      parseInt(espaceId),
      requete.user.userId,
      parseInt(membreId),
      donnees.role
    );
  }

  @Delete(':espaceId')
  async supprimerEspace(@Request() requete, @Param('espaceId') espaceId: string) {
    return this.serviceEspaces.supprimerEspace(parseInt(espaceId), requete.user.userId);
  }
}