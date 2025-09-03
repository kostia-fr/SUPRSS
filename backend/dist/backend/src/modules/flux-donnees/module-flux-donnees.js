"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModuleFluxDonnees = void 0;
const common_1 = require("@nestjs/common");
const controleur_flux_donnees_1 = require("./controleur-flux-donnees");
const service_flux_donnees_1 = require("./service-flux-donnees");
const service_traitements_async_1 = require("./service-traitements-async");
const gestionnaire_prisma_service_1 = require("../../../../database/src/acces/gestionnaire-prisma.service");
const requetes_sources_donnees_service_1 = require("../../../../database/src/requetes/requetes-sources-donnees.service");
const requetes_espaces_service_1 = require("../../../../database/src/requetes/requetes-espaces.service");
let ModuleFluxDonnees = class ModuleFluxDonnees {
};
exports.ModuleFluxDonnees = ModuleFluxDonnees;
exports.ModuleFluxDonnees = ModuleFluxDonnees = __decorate([
    (0, common_1.Module)({
        controllers: [controleur_flux_donnees_1.ControleurFluxDonnees],
        providers: [
            service_flux_donnees_1.ServiceFluxDonnees,
            service_traitements_async_1.ServiceTraitementsAsync,
            gestionnaire_prisma_service_1.GestionnairePrismaService,
            requetes_sources_donnees_service_1.RequetesSourcesDonneesService,
            requetes_espaces_service_1.RequetesEspacesService
        ],
        exports: [service_flux_donnees_1.ServiceFluxDonnees, service_traitements_async_1.ServiceTraitementsAsync],
    })
], ModuleFluxDonnees);
//# sourceMappingURL=module-flux-donnees.js.map