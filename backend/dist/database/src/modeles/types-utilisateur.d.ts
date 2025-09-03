export type TaillePolice = 'petit' | 'moyen' | 'grand';
export type PreferencesUtilisateur = {
    modeObscur?: boolean;
    taillePolice?: TaillePolice;
};
export declare function normaliserPreferences(donnees: unknown): PreferencesUtilisateur;
export type ProfilUtilisateur = {
    id: number;
    adresseEmail: string;
    nomComplet?: string | null;
    parametresUtilisateur: PreferencesUtilisateur;
    dateCreation: Date;
};
