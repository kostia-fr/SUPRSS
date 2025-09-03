"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceArticles = void 0;
const common_1 = require("@nestjs/common");
const gestionnaire_prisma_service_1 = require("../../../../database/src/acces/gestionnaire-prisma.service");
let ServiceArticles = class ServiceArticles {
    constructor(gestionnaireBDD) {
        this.gestionnaireBDD = gestionnaireBDD;
    }
    async marquerCommeLu(utilisateurId, articleId, statutLecture) {
        return this.gestionnaireBDD.statutArticle.upsert({
            where: { utilisateurId_articleId: { utilisateurId, articleId } },
            update: { estLu: statutLecture },
            create: { utilisateurId, articleId, estLu: statutLecture, estFavori: false },
        });
    }
    async basculerFavori(utilisateurId, articleId) {
        const statutExistant = await this.gestionnaireBDD.statutArticle.findUnique({
            where: { utilisateurId_articleId: { utilisateurId, articleId } },
        });
        return this.gestionnaireBDD.statutArticle.upsert({
            where: { utilisateurId_articleId: { utilisateurId, articleId } },
            update: { estFavori: !(statutExistant === null || statutExistant === void 0 ? void 0 : statutExistant.estFavori) },
            create: { utilisateurId, articleId, estLu: false, estFavori: true },
        });
    }
    async obtenirArticlesEspace(espaceId, utilisateurId, filtres) {
        const conditions = Object.assign(Object.assign({ source: { espaceId } }, ((filtres === null || filtres === void 0 ? void 0 : filtres.seulementsNonLus) && {
            statutsLecture: {
                none: { utilisateurId, estLu: true }
            }
        })), ((filtres === null || filtres === void 0 ? void 0 : filtres.seulementFavoris) && {
            statutsLecture: {
                some: { utilisateurId, estFavori: true }
            }
        }));
        return this.gestionnaireBDD.articleContenu.findMany({
            where: conditions,
            include: {
                source: true,
                statutsLecture: {
                    where: { utilisateurId },
                    select: { estLu: true, estFavori: true }
                }
            },
            orderBy: { datePublication: 'desc' },
            take: (filtres === null || filtres === void 0 ? void 0 : filtres.limite) || 50,
            skip: (filtres === null || filtres === void 0 ? void 0 : filtres.decalage) || 0,
        });
    }
    async obtenirArticlesSource(sourceId, utilisateurId) {
        return this.gestionnaireBDD.articleContenu.findMany({
            where: { sourceId },
            include: {
                source: true,
                statutsLecture: {
                    where: { utilisateurId },
                    select: { estLu: true, estFavori: true }
                }
            },
            orderBy: { datePublication: 'desc' },
        });
    }
    async obtenirArticlesFiltres(parametres) {
        const conditions = {
            source: { espaceId: parametres.espaceId },
        };
        if (parametres.sourceId) {
            conditions.sourceId = parametres.sourceId;
        }
        if (parametres.categorie) {
            conditions.source.categorieFeed = parametres.categorie;
        }
        if (parametres.recherche) {
            conditions.OR = [
                { titreArticle: { contains: parametres.recherche, mode: 'insensitive' } },
                { resumeArticle: { contains: parametres.recherche, mode: 'insensitive' } },
            ];
        }
        if (typeof parametres.estLu === 'boolean') {
            if (parametres.estLu) {
                conditions.statutsLecture = { some: { utilisateurId: parametres.utilisateurId, estLu: true } };
            }
            else {
                conditions.statutsLecture = { none: { utilisateurId: parametres.utilisateurId, estLu: true } };
            }
        }
        if (parametres.estFavori) {
            conditions.statutsLecture = Object.assign(Object.assign({}, conditions.statutsLecture), { some: { utilisateurId: parametres.utilisateurId, estFavori: true } });
        }
        return this.gestionnaireBDD.articleContenu.findMany({
            where: conditions,
            include: {
                source: true,
                statutsLecture: {
                    where: { utilisateurId: parametres.utilisateurId },
                    select: { estLu: true, estFavori: true }
                }
            },
            orderBy: { datePublication: 'desc' },
            take: parametres.limite || 20,
            skip: parametres.curseur || 0,
        });
    }
};
exports.ServiceArticles = ServiceArticles;
exports.ServiceArticles = ServiceArticles = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [gestionnaire_prisma_service_1.GestionnairePrismaService])
], ServiceArticles);
//# sourceMappingURL=service-articles-old.js.map