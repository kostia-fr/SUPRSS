import { GestionnairePrismaService } from '../acces/gestionnaire-prisma.service';
import { RoleCollaborateur } from '@prisma/client';
export declare class RequetesEspacesService {
    private readonly gestionnaireBDD;
    constructor(gestionnaireBDD: GestionnairePrismaService);
    creerNouvelEspace(utilisateurId: number, nom: string, description?: string, modePartage?: boolean): Promise<{
        membresEspace: {
            id: number;
            utilisateurId: number;
            roleUtilisateur: import(".prisma/client").$Enums.RoleCollaborateur;
            espaceId: number;
        }[];
    } & {
        id: number;
        dateCreation: Date;
        dateMiseAJour: Date;
        nom: string;
        descriptionEspace: string | null;
        modePartage: boolean;
        proprietaireId: number;
    }>;
    obtenirEspacesUtilisateur(utilisateurId: number): Promise<({
        membresEspace: {
            id: number;
            utilisateurId: number;
            roleUtilisateur: import(".prisma/client").$Enums.RoleCollaborateur;
            espaceId: number;
        }[];
    } & {
        id: number;
        dateCreation: Date;
        dateMiseAJour: Date;
        nom: string;
        descriptionEspace: string | null;
        modePartage: boolean;
        proprietaireId: number;
    })[]>;
    obtenirEspaceParId(espaceId: number): Promise<{
        membresEspace: {
            id: number;
            utilisateurId: number;
            roleUtilisateur: import(".prisma/client").$Enums.RoleCollaborateur;
            espaceId: number;
        }[];
    } & {
        id: number;
        dateCreation: Date;
        dateMiseAJour: Date;
        nom: string;
        descriptionEspace: string | null;
        modePartage: boolean;
        proprietaireId: number;
    }>;
    obtenirAppartenanceEspace(espaceId: number, utilisateurId: number): Promise<{
        id: number;
        utilisateurId: number;
        roleUtilisateur: import(".prisma/client").$Enums.RoleCollaborateur;
        espaceId: number;
    }>;
    obtenirMembresEspace(espaceId: number): Promise<({
        utilisateur: {
            id: number;
            adresseEmail: string;
            nomComplet: string;
        };
    } & {
        id: number;
        utilisateurId: number;
        roleUtilisateur: import(".prisma/client").$Enums.RoleCollaborateur;
        espaceId: number;
    })[]>;
    ajouterMembreEspace(espaceId: number, nouvelUtilisateurId: number, role: RoleCollaborateur): Promise<{
        id: number;
        utilisateurId: number;
        roleUtilisateur: import(".prisma/client").$Enums.RoleCollaborateur;
        espaceId: number;
    }>;
    modifierRoleMembre(espaceId: number, utilisateurCibleId: number, nouveauRole: RoleCollaborateur): Promise<{
        id: number;
        utilisateurId: number;
        roleUtilisateur: import(".prisma/client").$Enums.RoleCollaborateur;
        espaceId: number;
    }>;
    supprimerEspaceComplet(espaceId: number): Promise<{
        succes: boolean;
    }>;
}
