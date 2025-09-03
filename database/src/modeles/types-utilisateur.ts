export type TaillePolice = 'petit' | 'moyen' | 'grand';

export type PreferencesUtilisateur = {
  modeObscur?: boolean;
  taillePolice?: TaillePolice;
};

export function normaliserPreferences(donnees: unknown): PreferencesUtilisateur {
  return (donnees as PreferencesUtilisateur | null) ?? {};
}

export type ProfilUtilisateur = {
  id: number;
  adresseEmail: string;
  nomComplet?: string | null;
  parametresUtilisateur: PreferencesUtilisateur;
  dateCreation: Date;
};