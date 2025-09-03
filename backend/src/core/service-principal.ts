import { Injectable } from '@nestjs/common';

@Injectable()
export class ServicePrincipal {
  obtenirMessage(): string {
    return 'Serveur de flux RSS opérationnel';
  }
}