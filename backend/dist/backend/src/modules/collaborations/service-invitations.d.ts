import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';
import { RoleCollaborateur } from '@prisma/client';
export declare class ServiceInvitations {
    private readonly gestionnaireBDD;
    constructor(gestionnaireBDD: GestionnairePrismaService);
    creerInvitation(espaceId: number, emailDestinataire: string, rolePropose: RoleCollaborateur): Promise<{
        espace: {
            nom: string;
            descriptionEspace: string;
        };
    } & {
        id: number;
        dateCreation: Date;
        espaceId: number;
        emailDestinataire: string;
        rolePropose: import("@prisma/client").$Enums.RoleCollaborateur;
    }>;
    obtenirInvitationsEspace(espaceId: number): Promise<({
        espace: {
            nom: string;
        };
    } & {
        id: number;
        dateCreation: Date;
        espaceId: number;
        emailDestinataire: string;
        rolePropose: import("@prisma/client").$Enums.RoleCollaborateur;
    })[]>;
    supprimerInvitation(invitationId: number): Promise<{
        id: number;
        dateCreation: Date;
        espaceId: number;
        emailDestinataire: string;
        rolePropose: import("@prisma/client").$Enums.RoleCollaborateur;
    }>;
    obtenirInvitationsPourUtilisateur(email: string): Promise<({
        espace: {
            nom: string;
            descriptionEspace: string;
        };
    } & {
        id: number;
        dateCreation: Date;
        espaceId: number;
        emailDestinataire: string;
        rolePropose: import("@prisma/client").$Enums.RoleCollaborateur;
    })[]>;
    accepterInvitation(utilisateurId: number, invitationId: number, email: string): Promise<{
        succes: boolean;
    }>;
    refuserInvitation(email: string, invitationId: number): Promise<{
        id: number;
        dateCreation: Date;
        espaceId: number;
        emailDestinataire: string;
        rolePropose: import("@prisma/client").$Enums.RoleCollaborateur;
    }>;
}
