"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdaptateurRedisTempsReel = void 0;
const platform_socket_io_1 = require("@nestjs/platform-socket.io");
const redis_adapter_1 = require("@socket.io/redis-adapter");
const redis_1 = require("redis");
class AdaptateurRedisTempsReel extends platform_socket_io_1.IoAdapter {
    constructor(application) {
        super(application);
    }
    async connecterARedis() {
        const clientPub = (0, redis_1.createClient)({ url: `redis://${process.env.REDIS_HOST || 'localhost'}:${process.env.REDIS_PORT || 6379}` });
        const clientSub = clientPub.duplicate();
        await Promise.all([clientPub.connect(), clientSub.connect()]);
        this.clientRedisAdaptateur = clientPub;
        this.adaptateurIo = (0, redis_adapter_1.createAdapter)(clientPub, clientSub);
    }
    createIOServer(port, options) {
        const server = super.createIOServer(port, options);
        server.adapter(this.adaptateurIo);
        return server;
    }
}
exports.AdaptateurRedisTempsReel = AdaptateurRedisTempsReel;
//# sourceMappingURL=adaptateur-redis-temps-reel.js.map