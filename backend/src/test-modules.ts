import { Test, TestingModule } from '@nestjs/testing';
import { ModulePrincipal } from './configuration/module-principal';

async function testModules() {
  try {
    console.log('Test de chargement des modules NestJS...');
    
    const module: TestingModule = await Test.createTestingModule({
      imports: [ModulePrincipal],
    }).compile();

    const app = module.createNestApplication();
    
    console.log('Modules chargés avec succès !');
    
    // Test de démarrage rapide 
    await app.init();
    console.log('Application initialisée avec succès !');
    
    await app.close();
    console.log('Test terminé avec succès !');
    
  } catch (error) {
    console.error('Erreur lors du test des modules:', error);
    process.exit(1);
  }
}

testModules();