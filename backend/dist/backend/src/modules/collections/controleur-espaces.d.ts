import { Response } from 'express';
import { ServiceEspaces } from './service-espaces';
import { RoleCollaborateur } from '@prisma/client';
export declare class ControleurEspaces {
    private readonly serviceEspaces;
    constructor(serviceEspaces: ServiceEspaces);
    creerEspace(requete: any, donnees: {
        nom: string;
        description?: string;
        modePartage?: boolean;
    }): Promise<{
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
    obtenirEspaces(requete: any): Promise<({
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
    exporterEspaces(requete: any, format: 'json' | 'opml' | 'csv', reponse: Response): Promise<void>;
    importerEspaces(requete: any, fichier: Express.Multer.File): Promise<{
        importes: number;
        espaceCrees: number[];
    }>;
    obtenirEspace(requete: any, espaceId: string): Promise<{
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
    obtenirMembres(requete: any, espaceId: string): Promise<({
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
    ajouterMembre(requete: any, espaceId: string, donnees: {
        utilisateurId: number;
        role: RoleCollaborateur;
    }): Promise<{
        id: number;
        utilisateurId: number;
        roleUtilisateur: import("@prisma/client").$Enums.RoleCollaborateur;
        espaceId: number;
    }>;
    modifierRoleMembre(requete: any, espaceId: string, membreId: string, donnees: {
        role: RoleCollaborateur;
    }): Promise<{
        id: number;
        utilisateurId: number;
        roleUtilisateur: import("@prisma/client").$Enums.RoleCollaborateur;
        espaceId: number;
    }>;
    supprimerEspace(requete: any, espaceId: string): Promise<{
        succes: boolean;
    }>;
}
