import { Module } from '@nestjs/common';
import { ControleurEspaces } from './controleur-espaces';
import { ServiceEspaces } from './service-espaces';
import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';
import { RequetesEspacesService } from '@database/requetes/requetes-espaces.service';

@Module({
  controllers: [ControleurEspaces],
  providers: [ServiceEspaces, GestionnairePrismaService, RequetesEspacesService],
  exports: [ServiceEspaces],
})
export class ModuleEspaces {}