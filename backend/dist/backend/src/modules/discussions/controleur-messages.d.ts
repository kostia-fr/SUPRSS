import { ServiceMessages } from './service-messages';
export declare class ControleurMessages {
    private readonly serviceMessages;
    constructor(serviceMessages: ServiceMessages);
    envoyerMessage(requete: any, espaceId: string, donnees: {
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
        utilisateurId: number;
        espaceId: number;
        contenuMessage: string;
    }>;
    obtenirMessages(espaceId: string, limite?: string, decalage?: string): Promise<({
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
