import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Socket } from 'socket.io';

@Injectable()
export class GardeWebSocketJwt implements CanActivate {
  constructor(private readonly serviceJwt: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const client: Socket = context.switchToWs().getClient<Socket>();
    const jeton = this.extraireJeton(client);

    if (!jeton) {
      return false;
    }

    try {
      const donneesUtilisateur = this.serviceJwt.verify(jeton);
      client.data.utilisateur = donneesUtilisateur;
      return true;
    } catch {
      return false;
    }
  }

  private extraireJeton(client: Socket): string | null {
    const autorisation = client.handshake.headers.authorization;
    if (autorisation && autorisation.startsWith('Bearer ')) {
      return autorisation.substring(7);
    }
    
    const jetonQuery = client.handshake.auth?.token;
    if (jetonQuery) {
      return jetonQuery;
    }

    return null;
  }
}