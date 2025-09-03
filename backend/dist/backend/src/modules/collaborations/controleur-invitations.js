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
exports.ControleurInvitations = void 0;
const common_1 = require("@nestjs/common");
const service_invitations_1 = require("./service-invitations");
const garde_jwt_1 = require("../securite/garde-jwt");
let ControleurInvitations = class ControleurInvitations {
    constructor(serviceInvitations) {
        this.serviceInvitations = serviceInvitations;
    }
    async creerInvitation(requete, espaceId, donnees) {
        return this.serviceInvitations.creerInvitation(parseInt(espaceId), donnees.email, donnees.role);
    }
    async obtenirInvitations(espaceId) {
        return this.serviceInvitations.obtenirInvitationsEspace(parseInt(espaceId));
    }
    async supprimerInvitation(invitationId) {
        return this.serviceInvitations.supprimerInvitation(parseInt(invitationId));
    }
    async obtenirMesInvitations(requete) {
        return this.serviceInvitations.obtenirInvitationsPourUtilisateur(requete.user.email);
    }
    async accepterInvitation(requete, invitationId) {
        return this.serviceInvitations.accepterInvitation(requete.user.userId, parseInt(invitationId), requete.user.email);
    }
    async refuserInvitation(requete, invitationId) {
        return this.serviceInvitations.refuserInvitation(requete.user.email, parseInt(invitationId));
    }
};
exports.ControleurInvitations = ControleurInvitations;
__decorate([
    (0, common_1.Post)('espaces/:espaceId/invitations'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('espaceId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], ControleurInvitations.prototype, "creerInvitation", null);
__decorate([
    (0, common_1.Get)('espaces/:espaceId/invitations'),
    __param(0, (0, common_1.Param)('espaceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ControleurInvitations.prototype, "obtenirInvitations", null);
__decorate([
    (0, common_1.Delete)('invitations/:invitationId'),
    __param(0, (0, common_1.Param)('invitationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ControleurInvitations.prototype, "supprimerInvitation", null);
__decorate([
    (0, common_1.Get)('invitations/utilisateur'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ControleurInvitations.prototype, "obtenirMesInvitations", null);
__decorate([
    (0, common_1.Post)('invitations/:invitationId/accepter'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('invitationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ControleurInvitations.prototype, "accepterInvitation", null);
__decorate([
    (0, common_1.Post)('invitations/:invitationId/refuser'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('invitationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], ControleurInvitations.prototype, "refuserInvitation", null);
exports.ControleurInvitations = ControleurInvitations = __decorate([
    (0, common_1.Controller)('api/v1/collaborations'),
    (0, common_1.UseGuards)(garde_jwt_1.GardeJwt),
    __metadata("design:paramtypes", [service_invitations_1.ServiceInvitations])
], ControleurInvitations);
//# sourceMappingURL=controleur-invitations.js.map