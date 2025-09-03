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
exports.RequetesUtilisateursService = void 0;
const common_1 = require("@nestjs/common");
const gestionnaire_prisma_service_1 = require("../acces/gestionnaire-prisma.service");
const types_utilisateur_1 = require("../modeles/types-utilisateur");
let RequetesUtilisateursService = class RequetesUtilisateursService {
    constructor(gestionnaireBDD) {
        this.gestionnaireBDD = gestionnaireBDD;
    }
    async obtenirUtilisateurParId(identifiant) {
        const utilisateur = await this.gestionnaireBDD.utilisateurSysteme.findUnique({
            where: { id: identifiant },
            select: { id: true, adresseEmail: true, nomComplet: true, parametresUtilisateur: true, dateCreation: true },
        });
        if (!utilisateur)
            return null;
        return Object.assign(Object.assign({}, utilisateur), { parametresUtilisateur: (0, types_utilisateur_1.normaliserPreferences)(utilisateur.parametresUtilisateur) });
    }
    async obtenirUtilisateurParEmail(email) {
        return this.gestionnaireBDD.utilisateurSysteme.findUnique({
            where: { adresseEmail: email }
        });
    }
    async creerNouvelUtilisateur(email, motDePasseHash, nomComplet) {
        const utilisateur = await this.gestionnaireBDD.utilisateurSysteme.create({
            data: { adresseEmail: email, motDePasseHash, nomComplet },
            select: { id: true, adresseEmail: true, nomComplet: true, parametresUtilisateur: true, dateCreation: true },
        });
        return Object.assign(Object.assign({}, utilisateur), { parametresUtilisateur: (0, types_utilisateur_1.normaliserPreferences)(utilisateur.parametresUtilisateur) });
    }
    async mettreAJourPreferencesUtilisateur(identifiant, nouvellesPreferences) {
        const donneesCourantes = await this.gestionnaireBDD.utilisateurSysteme.findUnique({
            where: { id: identifiant },
            select: { parametresUtilisateur: true },
        });
        const preferencesActuelles = (0, types_utilisateur_1.normaliserPreferences)(donneesCourantes === null || donneesCourantes === void 0 ? void 0 : donneesCourantes.parametresUtilisateur);
        const preferencesFusionnees = Object.assign(Object.assign({}, preferencesActuelles), nouvellesPreferences);
        const utilisateur = await this.gestionnaireBDD.utilisateurSysteme.update({
            where: { id: identifiant },
            data: { parametresUtilisateur: preferencesFusionnees },
            select: { id: true, adresseEmail: true, nomComplet: true, parametresUtilisateur: true },
        });
        return Object.assign(Object.assign({}, utilisateur), { parametresUtilisateur: (0, types_utilisateur_1.normaliserPreferences)(utilisateur.parametresUtilisateur) });
    }
    async modifierMotDePasse(identifiant, nouveauHash) {
        return this.gestionnaireBDD.utilisateurSysteme.update({
            where: { id: identifiant },
            data: { motDePasseHash: nouveauHash },
        });
    }
};
exports.RequetesUtilisateursService = RequetesUtilisateursService;
exports.RequetesUtilisateursService = RequetesUtilisateursService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [gestionnaire_prisma_service_1.GestionnairePrismaService])
], RequetesUtilisateursService);
//# sourceMappingURL=requetes-utilisateurs.service.js.map