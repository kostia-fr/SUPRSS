import { Response } from 'express';
import { ServiceSecurite } from './service-securite';
export declare class ControleurSecurite {
    private readonly serviceSecurite;
    constructor(serviceSecurite: ServiceSecurite);
    inscription(donnees: {
        email: string;
        motDePasse: string;
        nom?: string;
    }): Promise<{
        parametresUtilisateur: import("@database/modeles/types-utilisateur").PreferencesUtilisateur;
        id: number;
        adresseEmail: string;
        nomComplet: string;
        dateCreation: Date;
    }>;
    connexion(donnees: {
        email: string;
        motDePasse: string;
    }): Promise<{
        jeton_acces: string;
        utilisateur: import("@database/modeles/types-utilisateur").ProfilUtilisateur;
    }>;
    profil(requete: any): Promise<import("@database/modeles/types-utilisateur").ProfilUtilisateur>;
    changerMotDePasse(requete: any, donnees: {
        motDePasseActuel: string;
        nouveauMotDePasse: string;
    }): Promise<{
        succes: boolean;
    }>;
    mettreAJourPreferences(requete: any, preferences: any): Promise<{
        parametresUtilisateur: import("@database/modeles/types-utilisateur").PreferencesUtilisateur;
        id: number;
        adresseEmail: string;
        nomComplet: string;
    }>;
    demarrerLiaisonGoogle(requete: any, donnees: {
        uriRedirection?: string;
    }): Promise<{
        url: string;
    }>;
    authGoogle(): Promise<void>;
    callbackGoogle(requete: any, reponse: Response): Promise<void>;
}
