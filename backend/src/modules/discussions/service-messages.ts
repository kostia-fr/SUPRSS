import { Injectable } from '@nestjs/common';
import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';

@Injectable()
export class ServiceMessages {
  constructor(private readonly gestionnaireBDD: GestionnairePrismaService) {}

  async envoyerMessage(utilisateurId: number, espaceId: number, contenu: string) {
    return this.gestionnaireBDD.messageDiscussion.create({
      data: {
        espaceId,
        utilisateurId,
        contenuMessage: contenu,
      },
      include: {
        utilisateur: {
          select: { id: true, adresseEmail: true, nomComplet: true }
        }
      }
    });
  }

  async obtenirMessagesEspace(espaceId: number, limite = 50, decalage = 0) {
    return this.gestionnaireBDD.messageDiscussion.findMany({
      where: { espaceId },
      include: {
        utilisateur: {
          select: { id: true, adresseEmail: true, nomComplet: true }
        }
      },
      orderBy: { dateCreation: 'desc' },
      take: limite,
      skip: decalage,
    });
  }
}