import { IoAdapter } from '@nestjs/platform-socket.io';
import { ServerOptions } from 'socket.io';
import { INestApplication } from '@nestjs/common';
export declare class AdaptateurRedisTempsReel extends IoAdapter {
    private clientRedisAdaptateur;
    private adaptateurIo;
    constructor(application: INestApplication);
    connecterARedis(): Promise<void>;
    createIOServer(port: number, options?: ServerOptions): any;
}
