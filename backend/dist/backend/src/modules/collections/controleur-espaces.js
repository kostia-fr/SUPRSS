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
exports.ControleurEspaces = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const service_espaces_1 = require("./service-espaces");
const garde_jwt_1 = require("../securite/garde-jwt");
let ControleurEspaces = class ControleurEspaces {
    constructor(serviceEspaces) {
        this.serviceEspaces = serviceEspaces;
    }
    async creerEspace(requete, donnees) {
        return this.serviceEspaces.creerEspace(requete.user.userId, donnees.nom, donnees.description, donnees.modePartage);
    }
    async obtenirEspaces(requete) {
        return this.serviceEspaces.obtenirEspacesUtilisateur(requete.user.userId);
    }
    async exporterEspaces(requete, format = 'json', reponse) {
        const resultat = await this.serviceEspaces.exporterEspaces(requete.user.userId, format);
        reponse.set({
            'Content-Type': resultat.typeContenu,
            'Content-Disposition': `attachment; filename="${resultat.nomFichier}"`,
        });
        reponse.send(resultat.buffer);
    }
    async importerEspaces(requete, fichier) {
        return this.serviceEspaces.importerEspaces(requete.user.userId, fichier);
    }
    async obtenirEspace(requete, espaceId) {
        return this.serviceEspaces.obtenirEspace(parseInt(espaceId), requete.user.userId);
    }
    async obtenirMembres(requete, espaceId) {
        return this.serviceEspaces.obtenirMembres(parseInt(espaceId), requete.user.userId);
    }
    async ajouterMembre(requete, espaceId, donnees) {
        return this.serviceEspaces.ajouterMembre(parseInt(espaceId), requete.user.userId, donnees.utilisateurId, donnees.role);
    }
    async modifierRoleMembre(requete, espaceId, membreId, donnees) {
        return this.serviceEspaces.modifierRoleMembre(parseInt(espaceId), requete.user.userId, parseInt(membreId), donnees.role);
    }
    async supprimerEspace(requete, espaceId) {
        return this.serviceEspaces.supprimerEspace(parseInt(espaceId), requete.user.userId);
    }
};
exports.ControleurEspaces = ControleurEspaces;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ControleurEspaces.prototype, "creerEspace", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ControleurEspaces.prototype, "obtenirEspaces", null);
__decorate([
    (0, common_1.Get)('export'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Query)('format')),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], ControleurEspaces.prototype, "exporterEspaces", null);
__decorate([
    (0, common_1.Post)('import'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('fichier')),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ControleurEspaces.prototype, "importerEspaces", null);
__decorate([
    (0, common_1.Get)(':espaceId'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('espaceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ControleurEspaces.prototype, "obtenirEspace", null);
__decorate([
    (0, common_1.Get)(':espaceId/membres'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('espaceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ControleurEspaces.prototype, "obtenirMembres", null);
__decorate([
    (0, common_1.Post)(':espaceId/membres'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('espaceId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], ControleurEspaces.prototype, "ajouterMembre", null);
__decorate([
    (0, common_1.Patch)(':espaceId/membres/:membreId/role'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('espaceId')),
    __param(2, (0, common_1.Param)('membreId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object]),
    __metadata("design:returntype", Promise)
], ControleurEspaces.prototype, "modifierRoleMembre", null);
__decorate([
    (0, common_1.Delete)(':espaceId'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('espaceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ControleurEspaces.prototype, "supprimerEspace", null);
exports.ControleurEspaces = ControleurEspaces = __decorate([
    (0, common_1.Controller)('api/v1/espaces'),
    (0, common_1.UseGuards)(garde_jwt_1.GardeJwt),
    __metadata("design:paramtypes", [service_espaces_1.ServiceEspaces])
], ControleurEspaces);
//# sourceMappingURL=controleur-espaces.js.map