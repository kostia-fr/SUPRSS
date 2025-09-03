import { Injectable } from '@nestjs/common';
import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';

@Injectable()
export class ServiceCommentaires {
  constructor(private readonly gestionnaireBDD: GestionnairePrismaService) {}

  async creerCommentaire(utilisateurId: number, articleId: number, contenu: string) {
    return this.gestionnaireBDD.commentaireArticle.create({
      data: {
        articleId,
        utilisateurId,
        contenuCommentaire: contenu,
      },
      include: {
        utilisateur: {
          select: { id: true, adresseEmail: true, nomComplet: true }
        }
      }
    });
  }

  async obtenirCommentairesArticle(articleId: number) {
    return this.gestionnaireBDD.commentaireArticle.findMany({
      where: { articleId },
      include: {
        utilisateur: {
          select: { id: true, adresseEmail: true, nomComplet: true }
        }
      },
      orderBy: { dateCreation: 'desc' }
    });
  }

  async modifierCommentaire(commentaireId: number, utilisateurId: number, nouveauContenu: string) {
    return this.gestionnaireBDD.commentaireArticle.updateMany({
      where: {
        id: commentaireId,
        utilisateurId // S'assurer que l'utilisateur peut modifier son propre commentaire
      },
      data: {
        contenuCommentaire: nouveauContenu
      }
    });
  }

  async supprimerCommentaire(commentaireId: number, utilisateurId: number) {
    return this.gestionnaireBDD.commentaireArticle.deleteMany({
      where: {
        id: commentaireId,
        utilisateurId
      }
    });
  }
}