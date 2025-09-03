import { RequetesSourcesDonneesService } from '@database/requetes/requetes-sources-donnees.service';
import { RequetesEspacesService } from '@database/requetes/requetes-espaces.service';
import { StatutSource } from '@prisma/client';
import { ServiceTraitementsAsync } from './service-traitements-async';
export declare class ServiceFluxDonnees {
    private readonly requetesSourcesDonnees;
    private readonly requetesEspaces;
    private readonly serviceTraitementsAsync;
    constructor(requetesSourcesDonnees: RequetesSourcesDonneesService, requetesEspaces: RequetesEspacesService, serviceTraitementsAsync: ServiceTraitementsAsync);
    private verifierAppartenanceOuEchouer;
    private verifierDroitsEdition;
    creerNouvelleSource(utilisateurId: number, parametres: {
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
    listerSourcesParEspace(utilisateurId: number, espaceId: number): Promise<{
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
    mettreAJourSource(utilisateurId: number, sourceId: number, modifications: {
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
    supprimerSource(utilisateurId: number, sourceId: number): Promise<{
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
    actualiserSource(utilisateurId: number, sourceId: number): Promise<{
        ajoutés: any;
        totalArticlesSource: number;
    }>;
    private extraireAuteur;
    private extraireDatePublication;
    private supprimerBalisesHtml;
    obtenirToutesLesSources(): Promise<{
        id: number;
        titreFeed: string;
        urlFeed: string;
        frequenceMiseAJour: string;
    }[]>;
}
