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
exports.ServiceCommentaires = void 0;
const common_1 = require("@nestjs/common");
const gestionnaire_prisma_service_1 = require("../../../../database/src/acces/gestionnaire-prisma.service");
let ServiceCommentaires = class ServiceCommentaires {
    constructor(gestionnaireBDD) {
        this.gestionnaireBDD = gestionnaireBDD;
    }
    async creerCommentaire(utilisateurId, articleId, contenu) {
        return this.gestionnaireBDD.commentaireArticle.create({
            data: {
                articleId,
                utilisateurId,
                contenuCommentaire: contenu,
            },
            include: {
                utilisateur: {
                    select: { id: true, adresseEmail: true, nomComplet: true }
                }
            }
        });
    }
    async obtenirCommentairesArticle(articleId) {
        return this.gestionnaireBDD.commentaireArticle.findMany({
            where: { articleId },
            include: {
                utilisateur: {
                    select: { id: true, adresseEmail: true, nomComplet: true }
                }
            },
            orderBy: { dateCreation: 'desc' }
        });
    }
    async modifierCommentaire(commentaireId, utilisateurId, nouveauContenu) {
        return this.gestionnaireBDD.commentaireArticle.updateMany({
            where: {
                id: commentaireId,
                utilisateurId
            },
            data: {
                contenuCommentaire: nouveauContenu
            }
        });
    }
    async supprimerCommentaire(commentaireId, utilisateurId) {
        return this.gestionnaireBDD.commentaireArticle.deleteMany({
            where: {
                id: commentaireId,
                utilisateurId
            }
        });
    }
};
exports.ServiceCommentaires = ServiceCommentaires;
exports.ServiceCommentaires = ServiceCommentaires = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [gestionnaire_prisma_service_1.GestionnairePrismaService])
], ServiceCommentaires);
//# sourceMappingURL=service-commentaires.js.map