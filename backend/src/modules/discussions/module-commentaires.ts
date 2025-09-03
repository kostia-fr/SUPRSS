import { Module } from '@nestjs/common';
import { ControleurCommentaires } from './controleur-commentaires';
import { ServiceCommentaires } from './service-commentaires';
import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';

@Module({
  controllers: [ControleurCommentaires],
  providers: [ServiceCommentaires, GestionnairePrismaService],
  exports: [ServiceCommentaires],
})
export class ModuleCommentaires {}