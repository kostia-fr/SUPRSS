"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModuleNotifications = void 0;
const common_1 = require("@nestjs/common");
const passerelle_notifications_1 = require("./passerelle-notifications");
const adaptateur_redis_temps_reel_1 = require("./adaptateur-redis-temps-reel");
const gestionnaire_prisma_service_1 = require("../../../../database/src/acces/gestionnaire-prisma.service");
let ModuleNotifications = class ModuleNotifications {
};
exports.ModuleNotifications = ModuleNotifications;
exports.ModuleNotifications = ModuleNotifications = __decorate([
    (0, common_1.Module)({
        providers: [passerelle_notifications_1.PasserelleNotifications, adaptateur_redis_temps_reel_1.AdaptateurRedisTempsReel, gestionnaire_prisma_service_1.GestionnairePrismaService],
        exports: [passerelle_notifications_1.PasserelleNotifications, adaptateur_redis_temps_reel_1.AdaptateurRedisTempsReel],
    })
], ModuleNotifications);
//# sourceMappingURL=module-notifications.js.map