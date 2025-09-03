import { Module } from '@nestjs/common';
import { ControleurInvitations } from './controleur-invitations';
import { ServiceInvitations } from './service-invitations';
import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';

@Module({
  controllers: [ControleurInvitations],
  providers: [ServiceInvitations, GestionnairePrismaService],
  exports: [ServiceInvitations],
})
export class ModuleInvitations {}