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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ControleurArticles = void 0;
const common_1 = require("@nestjs/common");
const service_articles_1 = require("./service-articles");
const garde_jwt_1 = require("../securite/garde-jwt");
let ControleurArticles = class ControleurArticles {
    constructor(serviceArticles) {
        this.serviceArticles = serviceArticles;
    }
    async obtenirArticles(requete, espaceId, nonLus, favoris, limite, decalage) {
        return this.serviceArticles.obtenirArticlesEspace(parseInt(espaceId), requete.user.userId, {
            seulementsNonLus: nonLus === 'true',
            seulementFavoris: favoris === 'true',
            limite: limite ? parseInt(limite) : undefined,
            decalage: decalage ? parseInt(decalage) : undefined,
        });
    }
    async marquerLecture(requete, articleId, donnees) {
        return this.serviceArticles.marquerCommeLu(requete.user.userId, parseInt(articleId), donnees.estLu);
    }
    async basculerFavori(requete, articleId) {
        return this.serviceArticles.basculerFavori(requete.user.userId, parseInt(articleId));
    }
    async obtenirArticlesSource(requete, sourceId) {
        return this.serviceArticles.obtenirArticlesSource(parseInt(sourceId), requete.user.userId);
    }
    async obtenirArticlesFiltres(requete, espaceId, sourceId, categorie, lu, favori, recherche, limite = '20', curseur) {
        return this.serviceArticles.obtenirArticlesFiltres({
            utilisateurId: requete.user.userId,
            espaceId: parseInt(espaceId),
            sourceId: sourceId ? parseInt(sourceId) : undefined,
            categorie,
            estLu: typeof lu === 'string' ? lu === 'true' : undefined,
            estFavori: typeof favori === 'string' ? favori === 'true' : undefined,
            recherche: recherche === null || recherche === void 0 ? void 0 : recherche.trim(),
            limite: parseInt(limite),
            curseur: curseur ? parseInt(curseur) : undefined,
        });
    }
};
exports.ControleurArticles = ControleurArticles;
__decorate([
    (0, common_1.Get)('articles'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Query)('espaceId')),
    __param(2, (0, common_1.Query)('nonLus')),
    __param(3, (0, common_1.Query)('favoris')),
    __param(4, (0, common_1.Query)('limite')),
    __param(5, (0, common_1.Query)('decalage')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], ControleurArticles.prototype, "obtenirArticles", null);
__decorate([
    (0, common_1.Patch)('articles/:articleId/lecture'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('articleId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], ControleurArticles.prototype, "marquerLecture", null);
__decorate([
    (0, common_1.Post)('articles/:articleId/favori'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('articleId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ControleurArticles.prototype, "basculerFavori", null);
__decorate([
    (0, common_1.Get)('sources/:sourceId/articles'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('sourceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ControleurArticles.prototype, "obtenirArticlesSource", null);
__decorate([
    (0, common_1.Get)('articles/filtres'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Query)('espaceId')),
    __param(2, (0, common_1.Query)('sourceId')),
    __param(3, (0, common_1.Query)('categorie')),
    __param(4, (0, common_1.Query)('lu')),
    __param(5, (0, common_1.Query)('favori')),
    __param(6, (0, common_1.Query)('q')),
    __param(7, (0, common_1.Query)('limite')),
    __param(8, (0, common_1.Query)('curseur')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, String, String, String, String, Object, String]),
    __metadata("design:returntype", Promise)
], ControleurArticles.prototype, "obtenirArticlesFiltres", null);
exports.ControleurArticles = ControleurArticles = __decorate([
    (0, common_1.Controller)('api/v1/contenus'),
    (0, common_1.UseGuards)(garde_jwt_1.GardeJwt),
    __metadata("design:paramtypes", [service_articles_1.ServiceArticles])
], ControleurArticles);
//# sourceMappingURL=controleur-articles.js.map