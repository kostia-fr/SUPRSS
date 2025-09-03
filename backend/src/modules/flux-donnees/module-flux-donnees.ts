import { Module } from '@nestjs/common';
import { ControleurFluxDonnees } from './controleur-flux-donnees';
import { ServiceFluxDonnees } from './service-flux-donnees';
import { ServiceTraitementsAsync } from './service-traitements-async';
import { WorkerRecuperationFlux } from './worker-recuperation-flux';
import { ServiceImportExport } from './service-import-export';
import { ControleurImportExport } from './controleur-import-export';
import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';
import { RequetesSourcesDonneesService } from '@database/requetes/requetes-sources-donnees.service';
import { RequetesEspacesService } from '@database/requetes/requetes-espaces.service';

@Module({
  controllers: [ControleurFluxDonnees, ControleurImportExport],
  providers: [
    ServiceFluxDonnees, 
    ServiceTraitementsAsync,
    ServiceImportExport,
    // WorkerRecuperationFlux, // Désactivé temporairement
    GestionnairePrismaService, 
    RequetesSourcesDonneesService,
    RequetesEspacesService
  ],
  exports: [ServiceFluxDonnees, ServiceTraitementsAsync, ServiceImportExport],
})
export class ModuleFluxDonnees {}