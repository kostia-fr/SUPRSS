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
exports.RequetesSourcesDonneesService = void 0;
const common_1 = require("@nestjs/common");
const gestionnaire_prisma_service_1 = require("../acces/gestionnaire-prisma.service");
const client_1 = require("@prisma/client");
let RequetesSourcesDonneesService = class RequetesSourcesDonneesService {
    constructor(gestionnaireBDD) {
        this.gestionnaireBDD = gestionnaireBDD;
    }
    async creerNouvelleSource(parametres) {
        var _a;
        return this.gestionnaireBDD.sourceDonnees.create({
            data: {
                espaceId: parametres.espaceId,
                titreFeed: parametres.titreFeed,
                urlFeed: parametres.urlFeed,
                descriptionFeed: parametres.descriptionFeed,
                categorieFeed: parametres.categorieFeed,
                frequenceMiseAJour: parametres.frequenceMiseAJour,
                statutSource: (_a = parametres.statutSource) !== null && _a !== void 0 ? _a : client_1.StatutSource.ACTIF,
            },
        });
    }
    async obtenirSourcesParEspace(espaceId) {
        return this.gestionnaireBDD.sourceDonnees.findMany({
            where: { espaceId },
            orderBy: { dateCreation: 'desc' },
        });
    }
    async obtenirSourceParId(sourceId) {
        return this.gestionnaireBDD.sourceDonnees.findUnique({
            where: { id: sourceId }
        });
    }
    async mettreAJourSource(sourceId, modifications) {
        return this.gestionnaireBDD.sourceDonnees.update({
            where: { id: sourceId },
            data: Object.assign({}, modifications),
        });
    }
    async mettreAJourDateRecuperation(sourceId) {
        return this.gestionnaireBDD.sourceDonnees.update({
            where: { id: sourceId },
            data: { derniereRecuperation: new Date() },
        });
    }
    async supprimerSourceComplete(sourceId) {
        const articles = await this.gestionnaireBDD.articleContenu.findMany({
            where: { sourceId },
            select: { id: true },
        });
        const idsArticles = articles.map(article => article.id);
        if (idsArticles.length > 0) {
            await this.gestionnaireBDD.commentaireArticle.deleteMany({ where: { articleId: { in: idsArticles } } });
            await this.gestionnaireBDD.statutArticle.deleteMany({ where: { articleId: { in: idsArticles } } });
            await this.gestionnaireBDD.articleContenu.deleteMany({ where: { id: { in: idsArticles } } });
        }
        return this.gestionnaireBDD.sourceDonnees.delete({ where: { id: sourceId } });
    }
    async ajouterArticlesEnLot(donneesArticles) {
        if (donneesArticles.length === 0)
            return;
        await this.gestionnaireBDD.articleContenu.createMany({
            data: donneesArticles,
            skipDuplicates: true
        });
    }
    async compterArticlesSource(sourceId) {
        return this.gestionnaireBDD.articleContenu.count({
            where: { sourceId }
        });
    }
    async obtenirToutesLesSources() {
        return this.gestionnaireBDD.sourceDonnees.findMany({
            select: { id: true, titreFeed: true, urlFeed: true, frequenceMiseAJour: true },
        });
    }
};
exports.RequetesSourcesDonneesService = RequetesSourcesDonneesService;
exports.RequetesSourcesDonneesService = RequetesSourcesDonneesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [gestionnaire_prisma_service_1.GestionnairePrismaService])
], RequetesSourcesDonneesService);
//# sourceMappingURL=requetes-sources-donnees.service.js.map