import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-google-oauth20';
import { Injectable } from '@nestjs/common';

@Injectable()
export class StrategieGoogle extends PassportStrategy(Strategy, 'google') {
  constructor() {
    super({
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:3000/auth/google/callback',
      scope: ['email', 'profile'],
    });
  }

  async validate(
    jetonAcces: string,
    jetonRafraichissement: string,
    profil: any,
    done: VerifyCallback,
  ): Promise<any> {
    // Cette méthode doit appeler le service d'authentification
    // pour gérer le login OAuth
    const utilisateur = {
      id: profil.id,
      email: profil.emails[0].value,
      nomComplet: profil.displayName,
      photo: profil.photos[0].value,
      jetonAcces,
      jetonRafraichissement,
      jeton_acces: 'temporary_token' // Sera remplacé par le vrai JWT
    };
    done(null, utilisateur);
  }
}