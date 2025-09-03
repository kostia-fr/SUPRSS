import { Injectable } from '@nestjs/common';
import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';
import { RoleCollaborateur } from '@prisma/client';

@Injectable()
export class ServiceInvitations {
  constructor(private readonly gestionnaireBDD: GestionnairePrismaService) {}

  async creerInvitation(espaceId: number, emailDestinataire: string, rolePropose: RoleCollaborateur) {
    return this.gestionnaireBDD.invitationCollaboration.create({
      data: {
        espaceId,
        emailDestinataire,
        rolePropose,
      },
      include: {
        espace: {
          select: { nom: true, descriptionEspace: true }
        }
      }
    });
  }

  async obtenirInvitationsEspace(espaceId: number) {
    return this.gestionnaireBDD.invitationCollaboration.findMany({
      where: { espaceId },
      include: {
        espace: {
          select: { nom: true }
        }
      },
      orderBy: { dateCreation: 'desc' }
    });
  }

  async supprimerInvitation(invitationId: number) {
    return this.gestionnaireBDD.invitationCollaboration.delete({
      where: { id: invitationId }
    });
  }

  async obtenirInvitationsPourUtilisateur(email: string) {
    return this.gestionnaireBDD.invitationCollaboration.findMany({
      where: { emailDestinataire: email },
      include: {
        espace: {
          select: { nom: true, descriptionEspace: true }
        }
      },
      orderBy: { dateCreation: 'desc' }
    });
  }

  async accepterInvitation(utilisateurId: number, invitationId: number, email: string) {
    const invitation = await this.gestionnaireBDD.invitationCollaboration.findUnique({
      where: { id: invitationId, emailDestinataire: email }
    });

    if (!invitation) {
      throw new Error('Invitation introuvable');
    }

    // Ajouter l'utilisateur à l'espace
    await this.gestionnaireBDD.appartenanceEspace.create({
      data: {
        utilisateurId,
        espaceId: invitation.espaceId,
        roleUtilisateur: invitation.rolePropose
      }
    });

    // Supprimer l'invitation
    await this.gestionnaireBDD.invitationCollaboration.delete({
      where: { id: invitationId }
    });

    return { succes: true };
  }

  async refuserInvitation(email: string, invitationId: number) {
    return this.gestionnaireBDD.invitationCollaboration.delete({
      where: { id: invitationId, emailDestinataire: email }
    });
  }
}