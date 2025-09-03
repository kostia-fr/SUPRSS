import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { ControleurPrincipal } from '../core/controleur-principal';
import { ServicePrincipal } from '../core/service-principal';
import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';
import { ModuleSecurite } from '../modules/securite/module-securite';
import { ModuleEspaces } from '../modules/collections/module-espaces'; 
import { ModuleFluxDonnees } from '../modules/flux-donnees/module-flux-donnees';
import { ModuleCommentaires } from '../modules/discussions/module-commentaires';
import { ModuleMessages } from '../modules/discussions/module-messages';
import { ModuleArticles } from '../modules/contenus/module-articles';
import { ModuleNotifications } from '../modules/notifications/module-notifications';
import { ModuleInvitations } from '../modules/collaborations/module-invitations';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: process.env.JWT_EXPIRES_IN },
    }),
    ModuleSecurite,
    ModuleEspaces,
    ModuleFluxDonnees,
    ModuleArticles,
    ModuleNotifications,
    ModuleMessages,
    ModuleCommentaires,
    ModuleInvitations,
  ],
  controllers: [ControleurPrincipal],
  providers: [ServicePrincipal, GestionnairePrismaService],
})
export class ModulePrincipal {}