import { GestionnairePrismaService } from '../acces/gestionnaire-prisma.service';
import { StatutSource } from '@prisma/client';
export declare class RequetesSourcesDonneesService {
    private readonly gestionnaireBDD;
    constructor(gestionnaireBDD: GestionnairePrismaService);
    creerNouvelleSource(parametres: {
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
        statutSource: import(".prisma/client").$Enums.StatutSource;
        etagCache: string | null;
        dernierModifie: string | null;
        derniereRecuperation: Date | null;
    }>;
    obtenirSourcesParEspace(espaceId: number): Promise<{
        id: number;
        dateCreation: Date;
        dateMiseAJour: Date;
        espaceId: number;
        titreFeed: string;
        urlFeed: string;
        descriptionFeed: string | null;
        categorieFeed: string | null;
        frequenceMiseAJour: string | null;
        statutSource: import(".prisma/client").$Enums.StatutSource;
        etagCache: string | null;
        dernierModifie: string | null;
        derniereRecuperation: Date | null;
    }[]>;
    obtenirSourceParId(sourceId: number): Promise<{
        id: number;
        dateCreation: Date;
        dateMiseAJour: Date;
        espaceId: number;
        titreFeed: string;
        urlFeed: string;
        descriptionFeed: string | null;
        categorieFeed: string | null;
        frequenceMiseAJour: string | null;
        statutSource: import(".prisma/client").$Enums.StatutSource;
        etagCache: string | null;
        dernierModifie: string | null;
        derniereRecuperation: Date | null;
    }>;
    mettreAJourSource(sourceId: number, modifications: {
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
        statutSource: import(".prisma/client").$Enums.StatutSource;
        etagCache: string | null;
        dernierModifie: string | null;
        derniereRecuperation: Date | null;
    }>;
    mettreAJourDateRecuperation(sourceId: number): Promise<{
        id: number;
        dateCreation: Date;
        dateMiseAJour: Date;
        espaceId: number;
        titreFeed: string;
        urlFeed: string;
        descriptionFeed: string | null;
        categorieFeed: string | null;
        frequenceMiseAJour: string | null;
        statutSource: import(".prisma/client").$Enums.StatutSource;
        etagCache: string | null;
        dernierModifie: string | null;
        derniereRecuperation: Date | null;
    }>;
    supprimerSourceComplete(sourceId: number): Promise<{
        id: number;
        dateCreation: Date;
        dateMiseAJour: Date;
        espaceId: number;
        titreFeed: string;
        urlFeed: string;
        descriptionFeed: string | null;
        categorieFeed: string | null;
        frequenceMiseAJour: string | null;
        statutSource: import(".prisma/client").$Enums.StatutSource;
        etagCache: string | null;
        dernierModifie: string | null;
        derniereRecuperation: Date | null;
    }>;
    ajouterArticlesEnLot(donneesArticles: Array<{
        sourceId: number;
        identifiantUnique?: string | null;
        urlArticle: string;
        titreArticle: string;
        auteurArticle?: string | null;
        datePublication?: Date | null;
        resumeArticle?: string | null;
        texteArticle?: string | null;
    }>): Promise<void>;
    compterArticlesSource(sourceId: number): Promise<number>;
    obtenirToutesLesSources(): Promise<{
        id: number;
        titreFeed: string;
        urlFeed: string;
        frequenceMiseAJour: string;
    }[]>;
}
