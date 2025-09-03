"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModuleEspaces = void 0;
const common_1 = require("@nestjs/common");
const controleur_espaces_1 = require("./controleur-espaces");
const service_espaces_1 = require("./service-espaces");
const gestionnaire_prisma_service_1 = require("../../../../database/src/acces/gestionnaire-prisma.service");
const requetes_espaces_service_1 = require("../../../../database/src/requetes/requetes-espaces.service");
let ModuleEspaces = class ModuleEspaces {
};
exports.ModuleEspaces = ModuleEspaces;
exports.ModuleEspaces = ModuleEspaces = __decorate([
    (0, common_1.Module)({
        controllers: [controleur_espaces_1.ControleurEspaces],
        providers: [service_espaces_1.ServiceEspaces, gestionnaire_prisma_service_1.GestionnairePrismaService, requetes_espaces_service_1.RequetesEspacesService],
        exports: [service_espaces_1.ServiceEspaces],
    })
], ModuleEspaces);
//# sourceMappingURL=module-espaces.js.map