import { OnModuleInit } from '@nestjs/common';
import { ServiceFluxDonnees } from './service-flux-donnees';
export declare class WorkerRecuperationFlux implements OnModuleInit {
    private readonly serviceFluxDonnees;
    private readonly logger;
    private worker;
    private connexionRedis;
    constructor(serviceFluxDonnees: ServiceFluxDonnees);
    onModuleInit(): Promise<void>;
    onModuleDestroy(): Promise<void>;
}
