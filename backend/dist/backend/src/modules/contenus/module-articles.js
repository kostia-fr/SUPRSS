"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModuleArticles = void 0;
const common_1 = require("@nestjs/common");
const controleur_articles_1 = require("./controleur-articles");
const service_articles_1 = require("./service-articles");
const gestionnaire_prisma_service_1 = require("../../../../database/src/acces/gestionnaire-prisma.service");
let ModuleArticles = class ModuleArticles {
};
exports.ModuleArticles = ModuleArticles;
exports.ModuleArticles = ModuleArticles = __decorate([
    (0, common_1.Module)({
        controllers: [controleur_articles_1.ControleurArticles],
        providers: [service_articles_1.ServiceArticles, gestionnaire_prisma_service_1.GestionnairePrismaService],
        exports: [service_articles_1.ServiceArticles],
    })
], ModuleArticles);
//# sourceMappingURL=module-articles.js.map