"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const module_principal_1 = require("./configuration/module-principal");
async function testModules() {
    try {
        console.log('Test de chargement des modules NestJS...');
        const module = await testing_1.Test.createTestingModule({
            imports: [module_principal_1.ModulePrincipal],
        }).compile();
        const app = module.createNestApplication();
        console.log('Modules chargés avec succès !');
        await app.init();
        console.log('Application initialisée avec succès !');
        await app.close();
        console.log('Test terminé avec succès !');
    }
    catch (error) {
        console.error('Erreur lors du test des modules:', error);
        process.exit(1);
    }
}
testModules();
//# sourceMappingURL=test-modules.js.map