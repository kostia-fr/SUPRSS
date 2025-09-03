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
exports.ServiceInvitations = void 0;
const common_1 = require("@nestjs/common");
const gestionnaire_prisma_service_1 = require("../../../../database/src/acces/gestionnaire-prisma.service");
let ServiceInvitations = class ServiceInvitations {
    constructor(gestionnaireBDD) {
        this.gestionnaireBDD = gestionnaireBDD;
    }
    async creerInvitation(espaceId, emailDestinataire, rolePropose) {
        return this.gestionnaireBDD.invitationCollaboration.create({
            data: {
                espaceId,
                emailDestinataire,
                rolePropose,
            },
            include: {
                espace: {
                    select: { nom: true, descriptionEspace: true }
                }
            }
        });
    }
    async obtenirInvitationsEspace(espaceId) {
        return this.gestionnaireBDD.invitationCollaboration.findMany({
            where: { espaceId },
            include: {
                espace: {
                    select: { nom: true }
                }
            },
            orderBy: { dateCreation: 'desc' }
        });
    }
    async supprimerInvitation(invitationId) {
        return this.gestionnaireBDD.invitationCollaboration.delete({
            where: { id: invitationId }
        });
    }
    async obtenirInvitationsPourUtilisateur(email) {
        return this.gestionnaireBDD.invitationCollaboration.findMany({
            where: { emailDestinataire: email },
            include: {
                espace: {
                    select: { nom: true, descriptionEspace: true }
                }
            },
            orderBy: { dateCreation: 'desc' }
        });
    }
    async accepterInvitation(utilisateurId, invitationId, email) {
        const invitation = await this.gestionnaireBDD.invitationCollaboration.findUnique({
            where: { id: invitationId, emailDestinataire: email }
        });
        if (!invitation) {
            throw new Error('Invitation introuvable');
        }
        await this.gestionnaireBDD.appartenanceEspace.create({
            data: {
                utilisateurId,
                espaceId: invitation.espaceId,
                roleUtilisateur: invitation.rolePropose
            }
        });
        await this.gestionnaireBDD.invitationCollaboration.delete({
            where: { id: invitationId }
        });
        return { succes: true };
    }
    async refuserInvitation(email, invitationId) {
        return this.gestionnaireBDD.invitationCollaboration.delete({
            where: { id: invitationId, emailDestinataire: email }
        });
    }
};
exports.ServiceInvitations = ServiceInvitations;
exports.ServiceInvitations = ServiceInvitations = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [gestionnaire_prisma_service_1.GestionnairePrismaService])
], ServiceInvitations);
//# sourceMappingURL=service-invitations.js.map