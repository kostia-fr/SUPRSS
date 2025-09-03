"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const module_principal_1 = require("./module-principal");
const adaptateur_redis_temps_reel_1 = require("../modules/notifications/adaptateur-redis-temps-reel");
async function demarrerServeur() {
    const application = await core_1.NestFactory.create(module_principal_1.ModulePrincipal, { cors: true });
    const adaptateurRedis = new adaptateur_redis_temps_reel_1.AdaptateurRedisTempsReel(application);
    await adaptateurRedis.connecterARedis();
    application.useWebSocketAdapter(adaptateurRedis);
    application.enableCors({
        origin: ['http://localhost:5173'],
        credentials: false,
    });
    await application.listen(3000);
}
demarrerServeur();
//# sourceMappingURL=serveur-principal.js.map