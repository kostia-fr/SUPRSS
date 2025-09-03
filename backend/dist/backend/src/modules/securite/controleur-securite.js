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
exports.ControleurSecurite = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const service_securite_1 = require("./service-securite");
const garde_jwt_1 = require("./garde-jwt");
let ControleurSecurite = class ControleurSecurite {
    constructor(serviceSecurite) {
        this.serviceSecurite = serviceSecurite;
    }
    async inscription(donnees) {
        return this.serviceSecurite.enregistrerUtilisateur(donnees.email, donnees.motDePasse, donnees.nom);
    }
    async connexion(donnees) {
        return this.serviceSecurite.connecterUtilisateur(donnees.email, donnees.motDePasse);
    }
    async profil(requete) {
        return this.serviceSecurite.obtenirProfilUtilisateur(requete.user.sub);
    }
    async changerMotDePasse(requete, donnees) {
        return this.serviceSecurite.modifierMotDePasse(requete.user.sub, donnees.motDePasseActuel, donnees.nouveauMotDePasse);
    }
    async mettreAJourPreferences(requete, preferences) {
        return this.serviceSecurite.mettreAJourPreferencesUtilisateur(requete.user.sub, preferences);
    }
    async demarrerLiaisonGoogle(requete, donnees) {
        return this.serviceSecurite.demarrerLiaisonGoogle(requete.user.sub, donnees.uriRedirection);
    }
    async authGoogle() { }
    async callbackGoogle(requete, reponse) {
        const { jeton_acces } = requete.user;
        reponse.redirect(`http://localhost:5173/auth/callback?token=${jeton_acces}`);
    }
};
exports.ControleurSecurite = ControleurSecurite;
__decorate([
    (0, common_1.Post)('inscription'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ControleurSecurite.prototype, "inscription", null);
__decorate([
    (0, common_1.Post)('connexion'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ControleurSecurite.prototype, "connexion", null);
__decorate([
    (0, common_1.UseGuards)(garde_jwt_1.GardeJwt),
    (0, common_1.Get)('profil'),
    __param(0, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ControleurSecurite.prototype, "profil", null);
__decorate([
    (0, common_1.UseGuards)(garde_jwt_1.GardeJwt),
    (0, common_1.Patch)('mot-de-passe'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ControleurSecurite.prototype, "changerMotDePasse", null);
__decorate([
    (0, common_1.UseGuards)(garde_jwt_1.GardeJwt),
    (0, common_1.Patch)('preferences'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ControleurSecurite.prototype, "mettreAJourPreferences", null);
__decorate([
    (0, common_1.UseGuards)(garde_jwt_1.GardeJwt),
    (0, common_1.Post)('google/lier'),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ControleurSecurite.prototype, "demarrerLiaisonGoogle", null);
__decorate([
    (0, common_1.Get)('google'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('google')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ControleurSecurite.prototype, "authGoogle", null);
__decorate([
    (0, common_1.Get)('google/callback'),
    (0, common_1.UseGuards)((0, passport_1.AuthGuard)('google')),
    __param(0, (0, common_1.Request)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ControleurSecurite.prototype, "callbackGoogle", null);
exports.ControleurSecurite = ControleurSecurite = __decorate([
    (0, common_1.Controller)('api/v1/securite'),
    __metadata("design:paramtypes", [service_securite_1.ServiceSecurite])
], ControleurSecurite);
//# sourceMappingURL=controleur-securite.js.map