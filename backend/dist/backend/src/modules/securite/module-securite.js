"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModuleSecurite = void 0;
const common_1 = require("@nestjs/common");
const controleur_securite_1 = require("./controleur-securite");
const service_securite_1 = require("./service-securite");
const strategie_jwt_1 = require("./strategie-jwt");
const strategie_google_1 = require("./strategie-google");
const gestionnaire_prisma_service_1 = require("../../../../database/src/acces/gestionnaire-prisma.service");
const requetes_utilisateurs_service_1 = require("../../../../database/src/requetes/requetes-utilisateurs.service");
let ModuleSecurite = class ModuleSecurite {
};
exports.ModuleSecurite = ModuleSecurite;
exports.ModuleSecurite = ModuleSecurite = __decorate([
    (0, common_1.Module)({
        controllers: [controleur_securite_1.ControleurSecurite],
        providers: [service_securite_1.ServiceSecurite, strategie_jwt_1.StrategieJwt, strategie_google_1.StrategieGoogle, gestionnaire_prisma_service_1.GestionnairePrismaService, requetes_utilisateurs_service_1.RequetesUtilisateursService],
        exports: [service_securite_1.ServiceSecurite],
    })
], ModuleSecurite);
//# sourceMappingURL=module-securite.js.map