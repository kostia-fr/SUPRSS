import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RequetesUtilisateursService } from '@database/requetes/requetes-utilisateurs.service';
import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';
import type { UtilisateurSysteme } from '@prisma/client';
import { PreferencesUtilisateur } from '@database/modeles/types-utilisateur';

@Injectable()
export class ServiceSecurite {
  constructor(
    private readonly serviceJwt: JwtService,
    private readonly requetesUtilisateurs: RequetesUtilisateursService,
    private readonly gestionnaireBDD: GestionnairePrismaService,
  ) {}

  private genererJeton(utilisateur: Pick<UtilisateurSysteme, 'id' | 'adresseEmail'>): string {
    const donneesJeton = { sub: utilisateur.id, email: utilisateur.adresseEmail };
    return this.serviceJwt.sign(donneesJeton);
  }

  private creerEtatOAuth(donnees: { mode: 'lier'; sub: number; redirect?: string }) {
    return this.serviceJwt.sign(donnees, { expiresIn: '10m' });
  }

  async tenterDecoderEtatOAuth(etat: string | null) {
    if (!etat) return null;
    try {
      return this.serviceJwt.verify(etat);
    } catch {
      return null;
    }
  }

  async enregistrerUtilisateur(email: string, motDePasse: string, nom?: string) {
    const utilisateurExistant = await this.requetesUtilisateurs.obtenirUtilisateurParEmail(email);
    if (utilisateurExistant) throw new BadRequestException('Adresse électronique déjà utilisée');

    if (!motDePasse || motDePasse.length < 8) {
      throw new BadRequestException('Le mot de passe doit contenir au moins 8 caractères');
    }

    const motDePasseHash = await bcrypt.hash(motDePasse, 10);
    return this.requetesUtilisateurs.creerNouvelUtilisateur(email, motDePasseHash, nom);
  }

  async connecterUtilisateur(email: string, motDePasse: string) {
    const utilisateur = await this.requetesUtilisateurs.obtenirUtilisateurParEmail(email);
    if (!utilisateur || !utilisateur.motDePasseHash) {
      throw new UnauthorizedException('Identifiants non valides');
    }

    const motDePasseValide = await bcrypt.compare(motDePasse, utilisateur.motDePasseHash);
    if (!motDePasseValide) throw new UnauthorizedException('Identifiants non valides');

    const jetonAcces = this.genererJeton(utilisateur);
    const profilUtilisateur = await this.requetesUtilisateurs.obtenirUtilisateurParId(utilisateur.id);

    return {
      jeton_acces: jetonAcces,
      utilisateur: profilUtilisateur,
    };
  }

  async modifierMotDePasse(utilisateurId: number, motDePasseActuel: string, nouveauMotDePasse: string) {
    const utilisateur = await this.requetesUtilisateurs.obtenirUtilisateurParEmail(
      (await this.requetesUtilisateurs.obtenirUtilisateurParId(utilisateurId))?.adresseEmail || ''
    );
    
    if (!utilisateur || !utilisateur.motDePasseHash) {
      throw new UnauthorizedException('Compte sans mot de passe local');
    }

    const motDePasseValide = await bcrypt.compare(motDePasseActuel, utilisateur.motDePasseHash);
    if (!motDePasseValide) throw new UnauthorizedException('Mot de passe actuel invalide');

    if (!nouveauMotDePasse || nouveauMotDePasse.length < 8) {
      throw new BadRequestException('Le nouveau mot de passe doit contenir au moins 8 caractères');
    }

    const nouveauHash = await bcrypt.hash(nouveauMotDePasse, 10);
    await this.requetesUtilisateurs.modifierMotDePasse(utilisateurId, nouveauHash);

    return { succes: true };
  }

  async obtenirProfilUtilisateur(utilisateurId: number) {
    return this.requetesUtilisateurs.obtenirUtilisateurParId(utilisateurId);
  }

  async mettreAJourPreferencesUtilisateur(utilisateurId: number, preferences: PreferencesUtilisateur) {
    return this.requetesUtilisateurs.mettreAJourPreferencesUtilisateur(utilisateurId, preferences);
  }

  async demarrerLiaisonGoogle(utilisateurId: number, uriRedirection?: string) {
    const etat = this.creerEtatOAuth({ mode: 'lier', sub: utilisateurId, redirect: uriRedirection });
    const identifiantClient = process.env.GOOGLE_CLIENT_ID!;
    const rappelEncode = encodeURIComponent(
      process.env.GOOGLE_CALLBACK_URL || 'http://localhost:3000/auth/google/callback',
    );
    const porteeEncodee = encodeURIComponent('email profile');

    const urlOAuth =
      `https://accounts.google.com/o/oauth2/v2/auth` +
      `?client_id=${identifiantClient}` +
      `&redirect_uri=${rappelEncode}` +
      `&response_type=code` +
      `&scope=${porteeEncodee}` +
      `&state=${encodeURIComponent(etat)}` +
      `&access_type=offline` +
      `&include_granted_scopes=true` +
      `&prompt=consent`;

    return { url: urlOAuth };
  }

  async lierCompteOAuth(
    utilisateurId: number,
    fournisseur: 'google',
    profil: any,
    jetonAcces?: string,
    jetonRafraichissement?: string,
  ) {
    const identifiantFournisseur: string | undefined = profil?.id;
    if (!identifiantFournisseur) throw new UnauthorizedException('Profil OAuth invalide');

    const compteExistant = await this.gestionnaireBDD.compteExterne.findUnique({
      where: { fournisseurIdentite_identifiantFournisseur: { fournisseurIdentite: fournisseur, identifiantFournisseur } },
      include: { utilisateur: true },
    });

    if (compteExistant && compteExistant.utilisateurId !== utilisateurId) {
      throw new ConflictException('Ce compte Google est déjà lié à un autre utilisateur');
    }

    if (!compteExistant) {
      await this.gestionnaireBDD.compteExterne.create({
        data: {
          fournisseurIdentite: fournisseur,
          identifiantFournisseur,
          utilisateurId,
          jetonAcces,
          jetonRafraichissement,
        },
      });
    } else if (jetonAcces || jetonRafraichissement) {
      await this.gestionnaireBDD.compteExterne.update({
        where: { fournisseurIdentite_identifiantFournisseur: { fournisseurIdentite: fournisseur, identifiantFournisseur } },
        data: { jetonAcces, jetonRafraichissement },
      });
    }

    const utilisateur = await this.requetesUtilisateurs.obtenirUtilisateurParId(utilisateurId);
    if (!utilisateur) throw new UnauthorizedException('Utilisateur introuvable');

    const jeton = this.genererJeton({ id: utilisateur.id, adresseEmail: utilisateur.adresseEmail });
    return {
      jeton_acces: jeton,
      utilisateur,
    };
  }

  async validerConnexionOAuth(
    profil: any,
    fournisseur: string,
    jetonAcces?: string,
    jetonRafraichissement?: string,
  ) {
    const email: string | undefined = profil?.emails?.[0]?.value;
    const identifiantFournisseur: string | undefined = profil?.id;

    if (!identifiantFournisseur) {
      throw new UnauthorizedException('Profil OAuth invalide');
    }
    if (!email) {
      throw new BadRequestException('Impossible d\'obtenir l\'adresse électronique');
    }

    let compte = await this.gestionnaireBDD.compteExterne.findUnique({
      where: {
        fournisseurIdentite_identifiantFournisseur: { fournisseurIdentite: fournisseur, identifiantFournisseur },
      },
      include: { utilisateur: true },
    });

    if (!compte) {
      let utilisateur = await this.requetesUtilisateurs.obtenirUtilisateurParEmail(email);

      if (!utilisateur) {
        utilisateur = await this.gestionnaireBDD.utilisateurSysteme.create({
          data: {
            adresseEmail: email,
            nomComplet: profil?.displayName || '',
            comptesLies: {
              create: { 
                fournisseurIdentite: fournisseur, 
                identifiantFournisseur, 
                jetonAcces, 
                jetonRafraichissement 
              },
            },
          },
        });
      } else {
        await this.gestionnaireBDD.compteExterne.create({
          data: {
            fournisseurIdentite: fournisseur,
            identifiantFournisseur,
            utilisateurId: utilisateur.id,
            jetonAcces,
            jetonRafraichissement,
          },
        });
      }

      compte = await this.gestionnaireBDD.compteExterne.findUnique({
        where: { fournisseurIdentite_identifiantFournisseur: { fournisseurIdentite: fournisseur, identifiantFournisseur } },
        include: { utilisateur: true },
      });
    }

    if (!compte?.utilisateur) throw new UnauthorizedException('Échec de la connexion OAuth');

    const jeton = this.genererJeton(compte.utilisateur);
    const profilUtilisateur = await this.requetesUtilisateurs.obtenirUtilisateurParId(compte.utilisateur.id);
    
    return {
      jeton_acces: jeton,
      utilisateur: profilUtilisateur,
    };
  }
}