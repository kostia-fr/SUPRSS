import { Module } from '@nestjs/common';
import { ControleurArticles } from './controleur-articles';
import { ServiceArticles } from './service-articles';
import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';

@Module({
  controllers: [ControleurArticles],
  providers: [ServiceArticles, GestionnairePrismaService],
  exports: [ServiceArticles],
})
export class ModuleArticles {}