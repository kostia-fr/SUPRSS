import { ServiceCommentaires } from './service-commentaires';
export declare class ControleurCommentaires {
    private readonly serviceCommentaires;
    constructor(serviceCommentaires: ServiceCommentaires);
    creerCommentaire(requete: any, articleId: string, donnees: {
        contenu: string;
    }): Promise<{
        utilisateur: {
            id: number;
            adresseEmail: string;
            nomComplet: string;
        };
    } & {
        id: number;
        dateCreation: Date;
        dateMiseAJour: Date;
        utilisateurId: number;
        contenuCommentaire: string;
        articleId: number;
    }>;
    obtenirCommentaires(articleId: string): Promise<({
        utilisateur: {
            id: number;
            adresseEmail: string;
            nomComplet: string;
        };
    } & {
        id: number;
        dateCreation: Date;
        dateMiseAJour: Date;
        utilisateurId: number;
        contenuCommentaire: string;
        articleId: number;
    })[]>;
    modifierCommentaire(requete: any, commentaireId: string, donnees: {
        contenu: string;
    }): Promise<import("@prisma/client").Prisma.BatchPayload>;
    supprimerCommentaire(requete: any, commentaireId: string): Promise<import("@prisma/client").Prisma.BatchPayload>;
    listerCommentaires(articleId: string, limite?: string, curseur?: string): Promise<({
        utilisateur: {
            id: number;
            adresseEmail: string;
            nomComplet: string;
        };
    } & {
        id: number;
        dateCreation: Date;
        dateMiseAJour: Date;
        utilisateurId: number;
        contenuCommentaire: string;
        articleId: number;
    })[]>;
}
