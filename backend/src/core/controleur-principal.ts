import { Controller, Get } from '@nestjs/common';
import { ServicePrincipal } from './service-principal';

@Controller()
export class ControleurPrincipal {
  constructor(private readonly servicePrincipal: ServicePrincipal) {}

  @Get()
  obtenirInformationsServeur(): string {
    return this.servicePrincipal.obtenirMessage();
  }
}