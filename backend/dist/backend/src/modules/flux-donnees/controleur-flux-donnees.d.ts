import { ServiceFluxDonnees } from './service-flux-donnees';
import { ServiceTraitementsAsync } from './service-traitements-async';
import { StatutSource } from '@prisma/client';
export declare class ControleurFluxDonnees {
    private readonly serviceFluxDonnees;
    private readonly serviceTraitementsAsync;
    constructor(serviceFluxDonnees: ServiceFluxDonnees, serviceTraitementsAsync: ServiceTraitementsAsync);
    creerSource(requete: any, donnees: {
        espaceId: number;
        titreFeed: string;
        urlFeed: string;
        descriptionFeed?: string;
        categorieFeed?: string;
        frequenceMiseAJour?: string;
        statutSource?: StatutSource;
    }): Promise<{
        id: number;
        dateCreation: Date;
        dateMiseAJour: Date;
        espaceId: number;
        titreFeed: string;
        urlFeed: string;
        descriptionFeed: string | null;
        categorieFeed: string | null;
        frequenceMiseAJour: string | null;
        statutSource: import("@prisma/client").$Enums.StatutSource;
        etagCache: string | null;
        dernierModifie: string | null;
        derniereRecuperation: Date | null;
    }>;
    listerSourcesEspace(requete: any, espaceId: string): Promise<{
        id: number;
        dateCreation: Date;
        dateMiseAJour: Date;
        espaceId: number;
        titreFeed: string;
        urlFeed: string;
        descriptionFeed: string | null;
        categorieFeed: string | null;
        frequenceMiseAJour: string | null;
        statutSource: import("@prisma/client").$Enums.StatutSource;
        etagCache: string | null;
        dernierModifie: string | null;
        derniereRecuperation: Date | null;
    }[]>;
    modifierSource(requete: any, sourceId: string, modifications: {
        titreFeed?: string;
        descriptionFeed?: string;
        categorieFeed?: string;
        frequenceMiseAJour?: string;
        statutSource?: StatutSource;
    }): Promise<{
        id: number;
        dateCreation: Date;
        dateMiseAJour: Date;
        espaceId: number;
        titreFeed: string;
        urlFeed: string;
        descriptionFeed: string | null;
        categorieFeed: string | null;
        frequenceMiseAJour: string | null;
        statutSource: import("@prisma/client").$Enums.StatutSource;
        etagCache: string | null;
        dernierModifie: string | null;
        derniereRecuperation: Date | null;
    }>;
    supprimerSource(requete: any, sourceId: string): Promise<{
        id: number;
        dateCreation: Date;
        dateMiseAJour: Date;
        espaceId: number;
        titreFeed: string;
        urlFeed: string;
        descriptionFeed: string | null;
        categorieFeed: string | null;
        frequenceMiseAJour: string | null;
        statutSource: import("@prisma/client").$Enums.StatutSource;
        etagCache: string | null;
        dernierModifie: string | null;
        derniereRecuperation: Date | null;
    }>;
    actualiserSource(requete: any, sourceId: string): Promise<{
        ajoutés: any;
        totalArticlesSource: number;
    }>;
    programmerSource(sourceId: string): Promise<void>;
    arreterSource(sourceId: string): Promise<void>;
    reprogrammerToutesLesSources(): Promise<{
        programmees: number;
    }>;
}
