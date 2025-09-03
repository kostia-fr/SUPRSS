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
exports.ControleurCommentaires = void 0;
const common_1 = require("@nestjs/common");
const service_commentaires_1 = require("./service-commentaires");
const garde_jwt_1 = require("../securite/garde-jwt");
let ControleurCommentaires = class ControleurCommentaires {
    constructor(serviceCommentaires) {
        this.serviceCommentaires = serviceCommentaires;
    }
    async creerCommentaire(requete, articleId, donnees) {
        return this.serviceCommentaires.creerCommentaire(requete.user.userId, parseInt(articleId), donnees.contenu);
    }
    async obtenirCommentaires(articleId) {
        return this.serviceCommentaires.obtenirCommentairesArticle(parseInt(articleId));
    }
    async modifierCommentaire(requete, commentaireId, donnees) {
        return this.serviceCommentaires.modifierCommentaire(parseInt(commentaireId), requete.user.userId, donnees.contenu);
    }
    async supprimerCommentaire(requete, commentaireId) {
        return this.serviceCommentaires.supprimerCommentaire(parseInt(commentaireId), requete.user.userId);
    }
    async listerCommentaires(articleId, limite = '50', curseur) {
        return this.serviceCommentaires.obtenirCommentairesArticle(parseInt(articleId));
    }
};
exports.ControleurCommentaires = ControleurCommentaires;
__decorate([
    (0, common_1.Post)('articles/:articleId/commentaires'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('articleId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], ControleurCommentaires.prototype, "creerCommentaire", null);
__decorate([
    (0, common_1.Get)('articles/:articleId/commentaires'),
    __param(0, (0, common_1.Param)('articleId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ControleurCommentaires.prototype, "obtenirCommentaires", null);
__decorate([
    (0, common_1.Put)('commentaires/:commentaireId'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('commentaireId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], ControleurCommentaires.prototype, "modifierCommentaire", null);
__decorate([
    (0, common_1.Delete)('commentaires/:commentaireId'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('commentaireId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ControleurCommentaires.prototype, "supprimerCommentaire", null);
__decorate([
    (0, common_1.Get)('commentaires/article/:articleId/liste'),
    __param(0, (0, common_1.Param)('articleId')),
    __param(1, (0, common_1.Query)('limite')),
    __param(2, (0, common_1.Query)('curseur')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String]),
    __metadata("design:returntype", Promise)
], ControleurCommentaires.prototype, "listerCommentaires", null);
exports.ControleurCommentaires = ControleurCommentaires = __decorate([
    (0, common_1.Controller)('api/v1/discussions'),
    (0, common_1.UseGuards)(garde_jwt_1.GardeJwt),
    __metadata("design:paramtypes", [service_commentaires_1.ServiceCommentaires])
], ControleurCommentaires);
//# sourceMappingURL=controleur-commentaires.js.map