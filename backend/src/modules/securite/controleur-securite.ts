import { Controller, Post, Get, Body, UseGuards, Request, Patch, Res } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Response } from 'express';
import { ServiceSecurite } from './service-securite';
import { GardeJwt } from './garde-jwt';

@Controller('api/v1/securite')
export class ControleurSecurite {
  constructor(private readonly serviceSecurite: ServiceSecurite) {}

  @Post('inscription')
  async inscription(@Body() donnees: { email: string; motDePasse: string; nom?: string }) {
    return this.serviceSecurite.enregistrerUtilisateur(donnees.email, donnees.motDePasse, donnees.nom);
  }

  @Post('connexion')
  async connexion(@Body() donnees: { email: string; motDePasse: string }) {
    return this.serviceSecurite.connecterUtilisateur(donnees.email, donnees.motDePasse);
  }

  @UseGuards(GardeJwt)
  @Get('profil')
  async profil(@Request() requete) {
    return this.serviceSecurite.obtenirProfilUtilisateur(requete.user.sub);
  }

  @UseGuards(GardeJwt)
  @Patch('mot-de-passe')
  async changerMotDePasse(
    @Request() requete,
    @Body() donnees: { motDePasseActuel: string; nouveauMotDePasse: string }
  ) {
    return this.serviceSecurite.modifierMotDePasse(
      requete.user.sub,
      donnees.motDePasseActuel,
      donnees.nouveauMotDePasse
    );
  }

  @UseGuards(GardeJwt)
  @Patch('preferences')
  async mettreAJourPreferences(@Request() requete, @Body() preferences: any) {
    return this.serviceSecurite.mettreAJourPreferencesUtilisateur(requete.user.sub, preferences);
  }

  @UseGuards(GardeJwt)
  @Post('google/lier')
  async demarrerLiaisonGoogle(@Request() requete, @Body() donnees: { uriRedirection?: string }) {
    return this.serviceSecurite.demarrerLiaisonGoogle(requete.user.sub, donnees.uriRedirection);
  }

  @Get('google')
  @UseGuards(AuthGuard('google'))
  async authGoogle() {}

  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  async callbackGoogle(@Request() requete, @Res() reponse: Response) {
    const { jeton_acces } = requete.user;
    reponse.redirect(`http://localhost:5173/auth/callback?token=${jeton_acces}`);
  }
}