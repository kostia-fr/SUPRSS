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
exports.ServiceMessages = void 0;
const common_1 = require("@nestjs/common");
const gestionnaire_prisma_service_1 = require("../../../../database/src/acces/gestionnaire-prisma.service");
let ServiceMessages = class ServiceMessages {
    constructor(gestionnaireBDD) {
        this.gestionnaireBDD = gestionnaireBDD;
    }
    async envoyerMessage(utilisateurId, espaceId, contenu) {
        return this.gestionnaireBDD.messageDiscussion.create({
            data: {
                espaceId,
                utilisateurId,
                contenuMessage: contenu,
            },
            include: {
                utilisateur: {
                    select: { id: true, adresseEmail: true, nomComplet: true }
                }
            }
        });
    }
    async obtenirMessagesEspace(espaceId, limite = 50, decalage = 0) {
        return this.gestionnaireBDD.messageDiscussion.findMany({
            where: { espaceId },
            include: {
                utilisateur: {
                    select: { id: true, adresseEmail: true, nomComplet: true }
                }
            },
            orderBy: { dateCreation: 'desc' },
            take: limite,
            skip: decalage,
        });
    }
};
exports.ServiceMessages = ServiceMessages;
exports.ServiceMessages = ServiceMessages = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [gestionnaire_prisma_service_1.GestionnairePrismaService])
], ServiceMessages);
//# sourceMappingURL=service-messages.js.map