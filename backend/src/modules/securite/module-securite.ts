import { Module } from '@nestjs/common';
import { ControleurSecurite } from './controleur-securite';
import { ServiceSecurite } from './service-securite';
import { StrategieJwt } from './strategie-jwt';
import { StrategieGoogle } from './strategie-google';
import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';
import { RequetesUtilisateursService } from '@database/requetes/requetes-utilisateurs.service';

@Module({
  controllers: [ControleurSecurite],
  providers: [ServiceSecurite, StrategieJwt, StrategieGoogle, GestionnairePrismaService, RequetesUtilisateursService],
  exports: [ServiceSecurite],
})
export class ModuleSecurite {}