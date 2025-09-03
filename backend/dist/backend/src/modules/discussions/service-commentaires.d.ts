import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';
export declare class ServiceCommentaires {
    private readonly gestionnaireBDD;
    constructor(gestionnaireBDD: GestionnairePrismaService);
    creerCommentaire(utilisateurId: number, articleId: number, contenu: string): Promise<{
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
    obtenirCommentairesArticle(articleId: number): Promise<({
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
    modifierCommentaire(commentaireId: number, utilisateurId: number, nouveauContenu: string): Promise<import("@prisma/client").Prisma.BatchPayload>;
    supprimerCommentaire(commentaireId: number, utilisateurId: number): Promise<import("@prisma/client").Prisma.BatchPayload>;
}
