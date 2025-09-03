import { JwtService } from '@nestjs/jwt';
import { RequetesUtilisateursService } from '@database/requetes/requetes-utilisateurs.service';
import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';
import { PreferencesUtilisateur } from '@database/modeles/types-utilisateur';
export declare class ServiceSecurite {
    private readonly serviceJwt;
    private readonly requetesUtilisateurs;
    private readonly gestionnaireBDD;
    constructor(serviceJwt: JwtService, requetesUtilisateurs: RequetesUtilisateursService, gestionnaireBDD: GestionnairePrismaService);
    private genererJeton;
    private creerEtatOAuth;
    tenterDecoderEtatOAuth(etat: string | null): Promise<any>;
    enregistrerUtilisateur(email: string, motDePasse: string, nom?: string): Promise<{
        parametresUtilisateur: PreferencesUtilisateur;
        id: number;
        adresseEmail: string;
        nomComplet: string;
        dateCreation: Date;
    }>;
    connecterUtilisateur(email: string, motDePasse: string): Promise<{
        jeton_acces: string;
        utilisateur: import("@database/modeles/types-utilisateur").ProfilUtilisateur;
    }>;
    modifierMotDePasse(utilisateurId: number, motDePasseActuel: string, nouveauMotDePasse: string): Promise<{
        succes: boolean;
    }>;
    obtenirProfilUtilisateur(utilisateurId: number): Promise<import("@database/modeles/types-utilisateur").ProfilUtilisateur>;
    mettreAJourPreferencesUtilisateur(utilisateurId: number, preferences: PreferencesUtilisateur): Promise<{
        parametresUtilisateur: PreferencesUtilisateur;
        id: number;
        adresseEmail: string;
        nomComplet: string;
    }>;
    demarrerLiaisonGoogle(utilisateurId: number, uriRedirection?: string): Promise<{
        url: string;
    }>;
    lierCompteOAuth(utilisateurId: number, fournisseur: 'google', profil: any, jetonAcces?: string, jetonRafraichissement?: string): Promise<{
        jeton_acces: string;
        utilisateur: import("@database/modeles/types-utilisateur").ProfilUtilisateur;
    }>;
    validerConnexionOAuth(profil: any, fournisseur: string, jetonAcces?: string, jetonRafraichissement?: string): Promise<{
        jeton_acces: string;
        utilisateur: import("@database/modeles/types-utilisateur").ProfilUtilisateur;
    }>;
}
