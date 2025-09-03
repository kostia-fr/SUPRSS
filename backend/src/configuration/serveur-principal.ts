import { NestFactory } from '@nestjs/core';
import { ModulePrincipal } from './module-principal';
import { AdaptateurRedisTempsReel } from '../modules/notifications/adaptateur-redis-temps-reel';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function demarrerServeur() {
  const application = await NestFactory.create(ModulePrincipal, { cors: true });

  const adaptateurRedis = new AdaptateurRedisTempsReel(application);
  await adaptateurRedis.connecterARedis();
  application.useWebSocketAdapter(adaptateurRedis);

  application.enableCors({
    origin: ['http://localhost:5173'],
    credentials: false,
  });

  await application.listen(3000);
}

demarrerServeur();