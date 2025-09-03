"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModuleInvitations = void 0;
const common_1 = require("@nestjs/common");
const controleur_invitations_1 = require("./controleur-invitations");
const service_invitations_1 = require("./service-invitations");
const gestionnaire_prisma_service_1 = require("../../../../database/src/acces/gestionnaire-prisma.service");
let ModuleInvitations = class ModuleInvitations {
};
exports.ModuleInvitations = ModuleInvitations;
exports.ModuleInvitations = ModuleInvitations = __decorate([
    (0, common_1.Module)({
        controllers: [controleur_invitations_1.ControleurInvitations],
        providers: [service_invitations_1.ServiceInvitations, gestionnaire_prisma_service_1.GestionnairePrismaService],
        exports: [service_invitations_1.ServiceInvitations],
    })
], ModuleInvitations);
//# sourceMappingURL=module-invitations.js.map