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
exports.ControleurFluxDonnees = void 0;
const common_1 = require("@nestjs/common");
const service_flux_donnees_1 = require("./service-flux-donnees");
const service_traitements_async_1 = require("./service-traitements-async");
const garde_jwt_1 = require("../securite/garde-jwt");
let ControleurFluxDonnees = class ControleurFluxDonnees {
    constructor(serviceFluxDonnees, serviceTraitementsAsync) {
        this.serviceFluxDonnees = serviceFluxDonnees;
        this.serviceTraitementsAsync = serviceTraitementsAsync;
    }
    async creerSource(requete, donnees) {
        return this.serviceFluxDonnees.creerNouvelleSource(requete.user.userId, donnees);
    }
    async listerSourcesEspace(requete, espaceId) {
        return this.serviceFluxDonnees.listerSourcesParEspace(requete.user.userId, parseInt(espaceId));
    }
    async modifierSource(requete, sourceId, modifications) {
        return this.serviceFluxDonnees.mettreAJourSource(requete.user.userId, parseInt(sourceId), modifications);
    }
    async supprimerSource(requete, sourceId) {
        return this.serviceFluxDonnees.supprimerSource(requete.user.userId, parseInt(sourceId));
    }
    async actualiserSource(requete, sourceId) {
        return this.serviceFluxDonnees.actualiserSource(requete.user.userId, parseInt(sourceId));
    }
    async programmerSource(sourceId) {
        return this.serviceTraitementsAsync.programmerRecuperationSource(parseInt(sourceId));
    }
    async arreterSource(sourceId) {
        return this.serviceTraitementsAsync.arreterRecuperationSource(parseInt(sourceId));
    }
    async reprogrammerToutesLesSources() {
        const sources = await this.serviceFluxDonnees.obtenirToutesLesSources();
        for (const source of sources) {
            await this.serviceTraitementsAsync.programmerRecuperationSource(source.id);
        }
        return { programmees: sources.length };
    }
};
exports.ControleurFluxDonnees = ControleurFluxDonnees;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ControleurFluxDonnees.prototype, "creerSource", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Query)('espaceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ControleurFluxDonnees.prototype, "listerSourcesEspace", null);
__decorate([
    (0, common_1.Put)(':sourceId'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('sourceId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], ControleurFluxDonnees.prototype, "modifierSource", null);
__decorate([
    (0, common_1.Delete)(':sourceId'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('sourceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ControleurFluxDonnees.prototype, "supprimerSource", null);
__decorate([
    (0, common_1.Post)(':sourceId/actualiser'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('sourceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ControleurFluxDonnees.prototype, "actualiserSource", null);
__decorate([
    (0, common_1.Post)(':sourceId/programmer'),
    __param(0, (0, common_1.Param)('sourceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ControleurFluxDonnees.prototype, "programmerSource", null);
__decorate([
    (0, common_1.Post)(':sourceId/arreter'),
    __param(0, (0, common_1.Param)('sourceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ControleurFluxDonnees.prototype, "arreterSource", null);
__decorate([
    (0, common_1.Post)('reprogrammer-toutes'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ControleurFluxDonnees.prototype, "reprogrammerToutesLesSources", null);
exports.ControleurFluxDonnees = ControleurFluxDonnees = __decorate([
    (0, common_1.Controller)('api/v1/flux-donnees'),
    (0, common_1.UseGuards)(garde_jwt_1.GardeJwt),
    __metadata("design:paramtypes", [service_flux_donnees_1.ServiceFluxDonnees,
        service_traitements_async_1.ServiceTraitementsAsync])
], ControleurFluxDonnees);
//# sourceMappingURL=controleur-flux-donnees.js.map