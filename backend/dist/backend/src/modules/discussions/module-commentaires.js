"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModuleCommentaires = void 0;
const common_1 = require("@nestjs/common");
const controleur_commentaires_1 = require("./controleur-commentaires");
const service_commentaires_1 = require("./service-commentaires");
const gestionnaire_prisma_service_1 = require("../../../../database/src/acces/gestionnaire-prisma.service");
let ModuleCommentaires = class ModuleCommentaires {
};
exports.ModuleCommentaires = ModuleCommentaires;
exports.ModuleCommentaires = ModuleCommentaires = __decorate([
    (0, common_1.Module)({
        controllers: [controleur_commentaires_1.ControleurCommentaires],
        providers: [service_commentaires_1.ServiceCommentaires, gestionnaire_prisma_service_1.GestionnairePrismaService],
        exports: [service_commentaires_1.ServiceCommentaires],
    })
], ModuleCommentaires);
//# sourceMappingURL=module-commentaires.js.map