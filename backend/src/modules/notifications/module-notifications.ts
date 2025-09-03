import { Module } from '@nestjs/common';
import { PasserelleNotifications } from './passerelle-notifications';
import { AdaptateurRedisTempsReel } from './adaptateur-redis-temps-reel';
import { GestionnairePrismaService } from '@database/acces/gestionnaire-prisma.service';

@Module({
  providers: [PasserelleNotifications, AdaptateurRedisTempsReel, GestionnairePrismaService],
  exports: [PasserelleNotifications, AdaptateurRedisTempsReel],
})
export class ModuleNotifications {}