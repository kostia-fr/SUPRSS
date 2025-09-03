import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';
export declare class ServiceMessages {
    private readonly gestionnaireBDD;
    constructor(gestionnaireBDD: GestionnairePrismaService);
    envoyerMessage(utilisateurId: number, espaceId: number, contenu: string): Promise<{
        utilisateur: {
            id: number;
            adresseEmail: string;
            nomComplet: string;
        };
    } & {
        id: number;
        dateCreation: Date;
        utilisateurId: number;
        espaceId: number;
        contenuMessage: string;
    }>;
    obtenirMessagesEspace(espaceId: number, limite?: number, decalage?: number): Promise<({
        utilisateur: {
            id: number;
            adresseEmail: string;
            nomComplet: string;
        };
    } & {
        id: number;
        dateCreation: Date;
        utilisateurId: number;
        espaceId: number;
        contenuMessage: string;
    })[]>;
}
