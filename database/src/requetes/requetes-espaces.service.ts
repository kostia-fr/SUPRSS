import { Injectable, NotFoundException } from '@nestjs/common';
import { GestionnairePrismaService } from '../acces/gestionnaire-prisma.service';
import { RoleCollaborateur } from '@prisma/client';

@Injectable()
export class RequetesEspacesService {
  constructor(private readonly gestionnaireBDD: GestionnairePrismaService) {}

  async creerNouvelEspace(utilisateurId: number, nom: string, description?: string, modePartage = false) {
    return this.gestionnaireBDD.espaceTravail.create({
      data: {
        nom,
        descriptionEspace: description ?? null,
        modePartage,
        proprietaire: { connect: { id: utilisateurId } },
        membresEspace: {
          create: {
            utilisateur: { connect: { id: utilisateurId } },
            roleUtilisateur: 'PROPRIETAIRE',
          },
        },
      },
      include: { membresEspace: true },
    });
  }

  async obtenirEspacesUtilisateur(utilisateurId: number) {
    return this.gestionnaireBDD.espaceTravail.findMany({
      where: { membresEspace: { some: { utilisateurId } } },
      include: { membresEspace: true },
      orderBy: [{ dateCreation: 'desc' }],
    });
  }

  async obtenirEspaceParId(espaceId: number) {
    const espace = await this.gestionnaireBDD.espaceTravail.findUnique({
      where: { id: espaceId },
      include: { membresEspace: true },
    });
    if (!espace) {
      throw new NotFoundException(`Espace avec l'ID ${espaceId} non trouvé`);
    }
    return espace;
  }

  async obtenirAppartenanceEspace(espaceId: number, utilisateurId: number) {
    return this.gestionnaireBDD.appartenanceEspace.findUnique({
      where: { utilisateurId_espaceId: { utilisateurId, espaceId } },
    });
  }

  async obtenirMembresEspace(espaceId: number) {
    return this.gestionnaireBDD.appartenanceEspace.findMany({
      where: { espaceId },
      include: { utilisateur: { select: { id: true, adresseEmail: true, nomComplet: true } } },
      orderBy: { roleUtilisateur: 'asc' },
    });
  }

  async ajouterMembreEspace(espaceId: number, nouvelUtilisateurId: number, role: RoleCollaborateur) {
    return this.gestionnaireBDD.appartenanceEspace.create({
      data: { espaceId, utilisateurId: nouvelUtilisateurId, roleUtilisateur: role },
    });
  }

  async modifierRoleMembre(espaceId: number, utilisateurCibleId: number, nouveauRole: RoleCollaborateur) {
    return this.gestionnaireBDD.appartenanceEspace.update({
      where: { utilisateurId_espaceId: { utilisateurId: utilisateurCibleId, espaceId } },
      data: { roleUtilisateur: nouveauRole },
    });
  }

  async supprimerEspaceComplet(espaceId: number) {
    await this.gestionnaireBDD.$transaction(async (transaction) => {
      const sourcesDonnees = await transaction.sourceDonnees.findMany({
        where: { espaceId },
        select: { id: true },
      });
      const idsSourcesDonnees = sourcesDonnees.map((source) => source.id);

      if (idsSourcesDonnees.length > 0) {
        const articles = await transaction.articleContenu.findMany({
          where: { sourceId: { in: idsSourcesDonnees } },
          select: { id: true },
        });
        const idsArticles = articles.map((article) => article.id);

        if (idsArticles.length > 0) {
          await transaction.commentaireArticle.deleteMany({ where: { articleId: { in: idsArticles } } });
          await transaction.statutArticle.deleteMany({ where: { articleId: { in: idsArticles } } });
          await transaction.articleContenu.deleteMany({ where: { id: { in: idsArticles } } });
        }

        await transaction.sourceDonnees.deleteMany({ where: { id: { in: idsSourcesDonnees } } });
      }

      await transaction.messageDiscussion.deleteMany({ where: { espaceId } });
      await transaction.appartenanceEspace.deleteMany({ where: { espaceId } });
      await transaction.espaceTravail.delete({ where: { id: espaceId } });
    });

    return { succes: true };
  }
}