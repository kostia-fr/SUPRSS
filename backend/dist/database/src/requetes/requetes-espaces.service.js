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
exports.RequetesEspacesService = void 0;
const common_1 = require("@nestjs/common");
const gestionnaire_prisma_service_1 = require("../acces/gestionnaire-prisma.service");
let RequetesEspacesService = class RequetesEspacesService {
    constructor(gestionnaireBDD) {
        this.gestionnaireBDD = gestionnaireBDD;
    }
    async creerNouvelEspace(utilisateurId, nom, description, modePartage = false) {
        return this.gestionnaireBDD.espaceTravail.create({
            data: {
                nom,
                descriptionEspace: description !== null && description !== void 0 ? description : null,
                modePartage,
                proprietaire: { connect: { id: utilisateurId } },
                membresEspace: {
                    create: {
                        utilisateur: { connect: { id: utilisateurId } },
                        roleUtilisateur: 'PROPRIETAIRE',
                    },
                },
            },
            include: { membresEspace: true },
        });
    }
    async obtenirEspacesUtilisateur(utilisateurId) {
        return this.gestionnaireBDD.espaceTravail.findMany({
            where: { membresEspace: { some: { utilisateurId } } },
            include: { membresEspace: true },
            orderBy: [{ dateCreation: 'desc' }],
        });
    }
    async obtenirEspaceParId(espaceId) {
        const espace = await this.gestionnaireBDD.espaceTravail.findUnique({
            where: { id: espaceId },
            include: { membresEspace: true },
        });
        if (!espace) {
            throw new common_1.NotFoundException(`Espace avec l'ID ${espaceId} non trouvé`);
        }
        return espace;
    }
    async obtenirAppartenanceEspace(espaceId, utilisateurId) {
        return this.gestionnaireBDD.appartenanceEspace.findUnique({
            where: { utilisateurId_espaceId: { utilisateurId, espaceId } },
        });
    }
    async obtenirMembresEspace(espaceId) {
        return this.gestionnaireBDD.appartenanceEspace.findMany({
            where: { espaceId },
            include: { utilisateur: { select: { id: true, adresseEmail: true, nomComplet: true } } },
            orderBy: { roleUtilisateur: 'asc' },
        });
    }
    async ajouterMembreEspace(espaceId, nouvelUtilisateurId, role) {
        return this.gestionnaireBDD.appartenanceEspace.create({
            data: { espaceId, utilisateurId: nouvelUtilisateurId, roleUtilisateur: role },
        });
    }
    async modifierRoleMembre(espaceId, utilisateurCibleId, nouveauRole) {
        return this.gestionnaireBDD.appartenanceEspace.update({
            where: { utilisateurId_espaceId: { utilisateurId: utilisateurCibleId, espaceId } },
            data: { roleUtilisateur: nouveauRole },
        });
    }
    async supprimerEspaceComplet(espaceId) {
        await this.gestionnaireBDD.$transaction(async (transaction) => {
            const sourcesDonnees = await transaction.sourceDonnees.findMany({
                where: { espaceId },
                select: { id: true },
            });
            const idsSourcesDonnees = sourcesDonnees.map((source) => source.id);
            if (idsSourcesDonnees.length > 0) {
                const articles = await transaction.articleContenu.findMany({
                    where: { sourceId: { in: idsSourcesDonnees } },
                    select: { id: true },
                });
                const idsArticles = articles.map((article) => article.id);
                if (idsArticles.length > 0) {
                    await transaction.commentaireArticle.deleteMany({ where: { articleId: { in: idsArticles } } });
                    await transaction.statutArticle.deleteMany({ where: { articleId: { in: idsArticles } } });
                    await transaction.articleContenu.deleteMany({ where: { id: { in: idsArticles } } });
                }
                await transaction.sourceDonnees.deleteMany({ where: { id: { in: idsSourcesDonnees } } });
            }
            await transaction.messageDiscussion.deleteMany({ where: { espaceId } });
            await transaction.appartenanceEspace.deleteMany({ where: { espaceId } });
            await transaction.espaceTravail.delete({ where: { id: espaceId } });
        });
        return { succes: true };
    }
};
exports.RequetesEspacesService = RequetesEspacesService;
exports.RequetesEspacesService = RequetesEspacesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [gestionnaire_prisma_service_1.GestionnairePrismaService])
], RequetesEspacesService);
//# sourceMappingURL=requetes-espaces.service.js.map