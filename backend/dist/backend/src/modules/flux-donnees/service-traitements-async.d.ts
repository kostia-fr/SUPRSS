export declare class ServiceTraitementsAsync {
    private fileTraitementFlux;
    private connexionRedis;
    constructor();
    programmerRecuperationSource(sourceId: number): Promise<void>;
    arreterRecuperationSource(sourceId: number): Promise<void>;
    obtenirStatutFile(): Promise<{
        [index: string]: number;
    }>;
}
