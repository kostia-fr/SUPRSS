import { GestionnairePrismaService } from '../acces/gestionnaire-prisma.service';
import { PreferencesUtilisateur, ProfilUtilisateur } from '../modeles/types-utilisateur';
export declare class RequetesUtilisateursService {
    private readonly gestionnaireBDD;
    constructor(gestionnaireBDD: GestionnairePrismaService);
    obtenirUtilisateurParId(identifiant: number): Promise<ProfilUtilisateur | null>;
    obtenirUtilisateurParEmail(email: string): Promise<{
        id: number;
        adresseEmail: string;
        motDePasseHash: string | null;
        nomComplet: string | null;
        parametresUtilisateur: import("@prisma/client/runtime/library").JsonValue;
        dateCreation: Date;
        dateMiseAJour: Date;
    }>;
    creerNouvelUtilisateur(email: string, motDePasseHash: string, nomComplet?: string): Promise<{
        parametresUtilisateur: PreferencesUtilisateur;
        id: number;
        adresseEmail: string;
        nomComplet: string;
        dateCreation: Date;
    }>;
    mettreAJourPreferencesUtilisateur(identifiant: number, nouvellesPreferences: PreferencesUtilisateur): Promise<{
        parametresUtilisateur: PreferencesUtilisateur;
        id: number;
        adresseEmail: string;
        nomComplet: string;
    }>;
    modifierMotDePasse(identifiant: number, nouveauHash: string): Promise<{
        id: number;
        adresseEmail: string;
        motDePasseHash: string | null;
        nomComplet: string | null;
        parametresUtilisateur: import("@prisma/client/runtime/library").JsonValue;
        dateCreation: Date;
        dateMiseAJour: Date;
    }>;
}
