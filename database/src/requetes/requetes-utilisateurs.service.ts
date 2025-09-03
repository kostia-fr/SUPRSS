import { Injectable } from '@nestjs/common';
import { GestionnairePrismaService } from '../acces/gestionnaire-prisma.service';
import { PreferencesUtilisateur, normaliserPreferences, ProfilUtilisateur } from '../modeles/types-utilisateur';

@Injectable()
export class RequetesUtilisateursService {
  constructor(private readonly gestionnaireBDD: GestionnairePrismaService) {}

  async obtenirUtilisateurParId(identifiant: number): Promise<ProfilUtilisateur | null> {
    const utilisateur = await this.gestionnaireBDD.utilisateurSysteme.findUnique({
      where: { id: identifiant },
      select: { id: true, adresseEmail: true, nomComplet: true, parametresUtilisateur: true, dateCreation: true },
    });
    
    if (!utilisateur) return null;
    
    return {
      ...utilisateur,
      parametresUtilisateur: normaliserPreferences(utilisateur.parametresUtilisateur),
    };
  }

  async obtenirUtilisateurParEmail(email: string) {
    return this.gestionnaireBDD.utilisateurSysteme.findUnique({
      where: { adresseEmail: email }
    });
  }

  async creerNouvelUtilisateur(email: string, motDePasseHash: string, nomComplet?: string) {
    const utilisateur = await this.gestionnaireBDD.utilisateurSysteme.create({
      data: { adresseEmail: email, motDePasseHash, nomComplet },
      select: { id: true, adresseEmail: true, nomComplet: true, parametresUtilisateur: true, dateCreation: true },
    });

    return {
      ...utilisateur,
      parametresUtilisateur: normaliserPreferences(utilisateur.parametresUtilisateur),
    };
  }

  async mettreAJourPreferencesUtilisateur(identifiant: number, nouvellesPreferences: PreferencesUtilisateur) {
    const donneesCourantes = await this.gestionnaireBDD.utilisateurSysteme.findUnique({
      where: { id: identifiant },
      select: { parametresUtilisateur: true },
    });

    const preferencesActuelles = normaliserPreferences(donneesCourantes?.parametresUtilisateur);
    const preferencesFusionnees = { ...preferencesActuelles, ...nouvellesPreferences };

    const utilisateur = await this.gestionnaireBDD.utilisateurSysteme.update({
      where: { id: identifiant },
      data: { parametresUtilisateur: preferencesFusionnees },
      select: { id: true, adresseEmail: true, nomComplet: true, parametresUtilisateur: true },
    });

    return {
      ...utilisateur,
      parametresUtilisateur: normaliserPreferences(utilisateur.parametresUtilisateur),
    };
  }

  async modifierMotDePasse(identifiant: number, nouveauHash: string) {
    return this.gestionnaireBDD.utilisateurSysteme.update({
      where: { id: identifiant },
      data: { motDePasseHash: nouveauHash },
    });
  }
}