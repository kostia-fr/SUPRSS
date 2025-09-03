import { 
  Controller, 
  Post, 
  Get, 
  Put, 
  Delete, 
  Body, 
  UseGuards, 
  Request, 
  Param, 
  Query 
} from '@nestjs/common';
import { ServiceFluxDonnees } from './service-flux-donnees';
import { ServiceTraitementsAsync } from './service-traitements-async';
import { GardeJwt } from '../securite/garde-jwt';
import { StatutSource } from '@prisma/client';

@Controller('api/v1/flux-donnees')
@UseGuards(GardeJwt)
export class ControleurFluxDonnees {
  constructor(
    private readonly serviceFluxDonnees: ServiceFluxDonnees,
    private readonly serviceTraitementsAsync: ServiceTraitementsAsync
  ) {}

  @Post()
  async creerSource(
    @Request() requete,
    @Body() donnees: {
      espaceId: number;
      titreFeed: string;
      urlFeed: string;
      descriptionFeed?: string;
      categorieFeed?: string;
      frequenceMiseAJour?: string;
      statutSource?: StatutSource;
    }
  ) {
    return this.serviceFluxDonnees.creerNouvelleSource(requete.user.userId, donnees);
  }

  @Get()
  async listerSourcesEspace(@Request() requete, @Query('espaceId') espaceId: string) {
    return this.serviceFluxDonnees.listerSourcesParEspace(requete.user.userId, parseInt(espaceId));
  }

  @Put(':sourceId')
  async modifierSource(
    @Request() requete,
    @Param('sourceId') sourceId: string,
    @Body() modifications: {
      titreFeed?: string;
      descriptionFeed?: string;
      categorieFeed?: string;
      frequenceMiseAJour?: string;
      statutSource?: StatutSource;
    }
  ) {
    return this.serviceFluxDonnees.mettreAJourSource(
      requete.user.userId, 
      parseInt(sourceId), 
      modifications
    );
  }

  @Delete(':sourceId')
  async supprimerSource(@Request() requete, @Param('sourceId') sourceId: string) {
    return this.serviceFluxDonnees.supprimerSource(requete.user.userId, parseInt(sourceId));
  }

  @Post(':sourceId/actualiser')
  async actualiserSource(@Request() requete, @Param('sourceId') sourceId: string) {
    return this.serviceFluxDonnees.actualiserSource(requete.user.userId, parseInt(sourceId));
  }

  @Post(':sourceId/programmer')
  async programmerSource(@Param('sourceId') sourceId: string) {
    return this.serviceTraitementsAsync.programmerRecuperationSource(parseInt(sourceId));
  }

  @Post(':sourceId/arreter')
  async arreterSource(@Param('sourceId') sourceId: string) {
    return this.serviceTraitementsAsync.arreterRecuperationSource(parseInt(sourceId));
  }

  @Post('reprogrammer-toutes')
  async reprogrammerToutesLesSources() {
    // Récupérer toutes les sources et les reprogrammer
    const sources = await this.serviceFluxDonnees.obtenirToutesLesSources();
    for (const source of sources) {
      await this.serviceTraitementsAsync.programmerRecuperationSource(source.id);
    }
    return { programmees: sources.length };
  }
}