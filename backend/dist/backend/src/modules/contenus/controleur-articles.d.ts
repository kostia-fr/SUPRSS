import { ServiceArticles } from './service-articles';
export declare class ControleurArticles {
    private readonly serviceArticles;
    constructor(serviceArticles: ServiceArticles);
    obtenirArticles(requete: any, espaceId: string, nonLus?: string, favoris?: string, limite?: string, decalage?: string): Promise<({
        source: {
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
        };
        statutsLecture: {
            estLu: boolean;
            estFavori: boolean;
        }[];
    } & {
        id: number;
        dateCreation: Date;
        sourceId: number;
        identifiantUnique: string | null;
        urlArticle: string;
        titreArticle: string;
        auteurArticle: string | null;
        datePublication: Date | null;
        resumeArticle: string | null;
        texteArticle: string | null;
    })[]>;
    marquerLecture(requete: any, articleId: string, donnees: {
        estLu: boolean;
    }): Promise<{
        id: number;
        utilisateurId: number;
        articleId: number;
        estLu: boolean;
        estFavori: boolean;
    }>;
    basculerFavori(requete: any, articleId: string): Promise<{
        id: number;
        utilisateurId: number;
        articleId: number;
        estLu: boolean;
        estFavori: boolean;
    }>;
    obtenirArticlesSource(requete: any, sourceId: string): Promise<({
        source: {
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
        };
        statutsLecture: {
            estLu: boolean;
            estFavori: boolean;
        }[];
    } & {
        id: number;
        dateCreation: Date;
        sourceId: number;
        identifiantUnique: string | null;
        urlArticle: string;
        titreArticle: string;
        auteurArticle: string | null;
        datePublication: Date | null;
        resumeArticle: string | null;
        texteArticle: string | null;
    })[]>;
    obtenirArticlesFiltres(requete: any, espaceId: string, sourceId?: string, categorie?: string, lu?: 'true' | 'false', favori?: 'true' | 'false', recherche?: string, limite?: string, curseur?: string): Promise<({
        source: {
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
        };
        statutsLecture: {
            estLu: boolean;
            estFavori: boolean;
        }[];
    } & {
        id: number;
        dateCreation: Date;
        sourceId: number;
        identifiantUnique: string | null;
        urlArticle: string;
        titreArticle: string;
        auteurArticle: string | null;
        datePublication: Date | null;
        resumeArticle: string | null;
        texteArticle: string | null;
    })[]>;
}
