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
exports.ControleurMessages = void 0;
const common_1 = require("@nestjs/common");
const service_messages_1 = require("./service-messages");
const garde_jwt_1 = require("../securite/garde-jwt");
let ControleurMessages = class ControleurMessages {
    constructor(serviceMessages) {
        this.serviceMessages = serviceMessages;
    }
    async envoyerMessage(requete, espaceId, donnees) {
        return this.serviceMessages.envoyerMessage(requete.user.userId, parseInt(espaceId), donnees.contenu);
    }
    async obtenirMessages(espaceId, limite, decalage) {
        return this.serviceMessages.obtenirMessagesEspace(parseInt(espaceId), limite ? parseInt(limite) : undefined, decalage ? parseInt(decalage) : undefined);
    }
};
exports.ControleurMessages = ControleurMessages;
__decorate([
    (0, common_1.Post)('espaces/:espaceId/messages'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Param)('espaceId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, Object]),
    __metadata("design:returntype", Promise)
], ControleurMessages.prototype, "envoyerMessage", null);
__decorate([
    (0, common_1.Get)('espaces/:espaceId/messages'),
    __param(0, (0, common_1.Param)('espaceId')),
    __param(1, (0, common_1.Query)('limite')),
    __param(2, (0, common_1.Query)('decalage')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], ControleurMessages.prototype, "obtenirMessages", null);
exports.ControleurMessages = ControleurMessages = __decorate([
    (0, common_1.Controller)('api/v1/discussions'),
    (0, common_1.UseGuards)(garde_jwt_1.GardeJwt),
    __metadata("design:paramtypes", [service_messages_1.ServiceMessages])
], ControleurMessages);
//# sourceMappingURL=controleur-messages.js.map