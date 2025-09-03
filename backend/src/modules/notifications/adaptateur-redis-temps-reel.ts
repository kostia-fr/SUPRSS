import { IoAdapter } from '@nestjs/platform-socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import { createClient } from 'redis';
import { ServerOptions } from 'socket.io';
import { INestApplication } from '@nestjs/common';

export class AdaptateurRedisTempsReel extends IoAdapter {
  private clientRedisAdaptateur: ReturnType<typeof createClient>;
  private adaptateurIo: ReturnType<typeof createAdapter>;

  constructor(application: INestApplication) {
    super(application);
  }

  async connecterARedis(): Promise<void> {
    const clientPub = createClient({ url: `redis://${process.env.REDIS_HOST || 'localhost'}:${process.env.REDIS_PORT || 6379}` });
    const clientSub = clientPub.duplicate();

    await Promise.all([clientPub.connect(), clientSub.connect()]);

    this.clientRedisAdaptateur = clientPub;
    this.adaptateurIo = createAdapter(clientPub, clientSub);
  }

  createIOServer(port: number, options?: ServerOptions): any {
    const server = super.createIOServer(port, options);
    server.adapter(this.adaptateurIo);
    return server;
  }
}