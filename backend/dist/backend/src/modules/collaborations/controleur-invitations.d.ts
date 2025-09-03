import { ServiceInvitations } from './service-invitations';
import type { RoleCollaborateur } from '@prisma/client';
export declare class ControleurInvitations {
    private readonly serviceInvitations;
    constructor(serviceInvitations: ServiceInvitations);
    creerInvitation(requete: any, espaceId: string, donnees: {
        email: string;
        role: RoleCollaborateur;
    }): Promise<{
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
    obtenirInvitations(espaceId: string): Promise<({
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
    supprimerInvitation(invitationId: string): Promise<{
        id: number;
        dateCreation: Date;
        espaceId: number;
        emailDestinataire: string;
        rolePropose: import("@prisma/client").$Enums.RoleCollaborateur;
    }>;
    obtenirMesInvitations(requete: any): Promise<({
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
    accepterInvitation(requete: any, invitationId: string): Promise<{
        succes: boolean;
    }>;
    refuserInvitation(requete: any, invitationId: string): Promise<{
        id: number;
        dateCreation: Date;
        espaceId: number;
        emailDestinataire: string;
        rolePropose: import("@prisma/client").$Enums.RoleCollaborateur;
    }>;
}
