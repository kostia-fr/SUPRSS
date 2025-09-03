"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModulePrincipal = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const controleur_principal_1 = require("../core/controleur-principal");
const service_principal_1 = require("../core/service-principal");
const gestionnaire_prisma_service_1 = require("../../../database/src/acces/gestionnaire-prisma.service");
const module_securite_1 = require("../modules/securite/module-securite");
const module_espaces_1 = require("../modules/collections/module-espaces");
const module_flux_donnees_1 = require("../modules/flux-donnees/module-flux-donnees");
const module_commentaires_1 = require("../modules/discussions/module-commentaires");
const module_messages_1 = require("../modules/discussions/module-messages");
const module_articles_1 = require("../modules/contenus/module-articles");
const module_notifications_1 = require("../modules/notifications/module-notifications");
const module_invitations_1 = require("../modules/collaborations/module-invitations");
let ModulePrincipal = class ModulePrincipal {
};
exports.ModulePrincipal = ModulePrincipal;
exports.ModulePrincipal = ModulePrincipal = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            jwt_1.JwtModule.register({
                global: true,
                secret: process.env.JWT_SECRET,
                signOptions: { expiresIn: process.env.JWT_EXPIRES_IN },
            }),
            module_securite_1.ModuleSecurite,
            module_espaces_1.ModuleEspaces,
            module_flux_donnees_1.ModuleFluxDonnees,
            module_articles_1.ModuleArticles,
            module_notifications_1.ModuleNotifications,
            module_messages_1.ModuleMessages,
            module_commentaires_1.ModuleCommentaires,
            module_invitations_1.ModuleInvitations,
        ],
        controllers: [controleur_principal_1.ControleurPrincipal],
        providers: [service_principal_1.ServicePrincipal, gestionnaire_prisma_service_1.GestionnairePrismaService],
    })
], ModulePrincipal);
//# sourceMappingURL=module-principal.js.map