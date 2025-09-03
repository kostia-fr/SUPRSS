import { RequetesEspacesService } from '@database/requetes/requetes-espaces.service';
import { RoleCollaborateur } from '@prisma/client';
export declare class ServiceEspaces {
    private readonly requetesEspaces;
    constructor(requetesEspaces: RequetesEspacesService);
    private verifierAppartenanceOuEchouer;
    private verifierDroitsEdition;
    creerEspace(utilisateurId: number, nom: string, description?: string, modePartage?: boolean): Promise<{
        membresEspace: {
            id: number;
            utilisateurId: number;
            roleUtilisateur: import("@prisma/client").$Enums.RoleCollaborateur;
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
            roleUtilisateur: import("@prisma/client").$Enums.RoleCollaborateur;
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
    obtenirEspace(espaceId: number, utilisateurId: number): Promise<{
        membresEspace: {
            id: number;
            utilisateurId: number;
            roleUtilisateur: import("@prisma/client").$Enums.RoleCollaborateur;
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
    ajouterMembre(espaceId: number, proprietaireId: number, nouvelUtilisateurId: number, role: RoleCollaborateur): Promise<{
        id: number;
        utilisateurId: number;
        roleUtilisateur: import("@prisma/client").$Enums.RoleCollaborateur;
        espaceId: number;
    }>;
    obtenirMembres(espaceId: number, demandeurId: number): Promise<({
        utilisateur: {
            id: number;
            adresseEmail: string;
            nomComplet: string;
        };
    } & {
        id: number;
        utilisateurId: number;
        roleUtilisateur: import("@prisma/client").$Enums.RoleCollaborateur;
        espaceId: number;
    })[]>;
    modifierRoleMembre(espaceId: number, proprietaireId: number, utilisateurCibleId: number, nouveauRole: RoleCollaborateur): Promise<{
        id: number;
        utilisateurId: number;
        roleUtilisateur: import("@prisma/client").$Enums.RoleCollaborateur;
        espaceId: number;
    }>;
    supprimerEspace(espaceId: number, demandeurId: number): Promise<{
        succes: boolean;
    }>;
    exporterEspaces(utilisateurId: number, format?: 'json' | 'opml' | 'csv'): Promise<{
        buffer: Buffer;
        nomFichier: string;
        typeContenu: string;
    }>;
    importerEspaces(utilisateurId: number, fichier: Express.Multer.File): Promise<{
        importes: number;
        espaceCrees: number[];
    }>;
    private convertirEnOPML;
    private convertirEnCSV;
    private depuisJSON;
    private depuisOPML;
    private depuisCSV;
}
