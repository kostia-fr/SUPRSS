import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';
export declare class ServiceArticles {
    private readonly gestionnaireBDD;
    constructor(gestionnaireBDD: GestionnairePrismaService);
    marquerCommeLu(utilisateurId: number, articleId: number, statutLecture: boolean): Promise<{
        id: number;
        utilisateurId: number;
        articleId: number;
        estLu: boolean;
        estFavori: boolean;
    }>;
    basculerFavori(utilisateurId: number, articleId: number): Promise<{
        id: number;
        utilisateurId: number;
        articleId: number;
        estLu: boolean;
        estFavori: boolean;
    }>;
    obtenirArticlesEspace(espaceId: number, utilisateurId: number, filtres?: {
        seulementsNonLus?: boolean;
        seulementFavoris?: boolean;
        limite?: number;
        decalage?: number;
    }): Promise<({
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
    obtenirArticlesSource(sourceId: number, utilisateurId: number): Promise<({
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
    obtenirArticlesFiltres(parametres: {
        utilisateurId: number;
        espaceId: number;
        sourceId?: number;
        categorie?: string;
        estLu?: boolean;
        estFavori?: boolean;
        recherche?: string;
        limite?: number;
        curseur?: number;
    }): Promise<({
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
