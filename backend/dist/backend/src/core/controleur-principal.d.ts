import { ServicePrincipal } from './service-principal';
export declare class ControleurPrincipal {
    private readonly servicePrincipal;
    constructor(servicePrincipal: ServicePrincipal);
    obtenirInformationsServeur(): string;
}
