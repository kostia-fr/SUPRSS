import { Module } from '@nestjs/common';
import { ControleurMessages } from './controleur-messages';
import { ServiceMessages } from './service-messages';
import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';

@Module({
  controllers: [ControleurMessages],
  providers: [ServiceMessages, GestionnairePrismaService],
  exports: [ServiceMessages],
})
export class ModuleMessages {}