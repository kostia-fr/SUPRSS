"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var PasserelleNotifications_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PasserelleNotifications = void 0;
const websockets_1 = require("@nestjs/websockets");
const common_1 = require("@nestjs/common");
const socket_io_1 = require("socket.io");
const garde_websocket_jwt_1 = require("./garde-websocket-jwt");
let PasserelleNotifications = PasserelleNotifications_1 = class PasserelleNotifications {
    constructor() {
        this.journaliseur = new common_1.Logger(PasserelleNotifications_1.name);
    }
    afterInit(serveur) {
        this.journaliseur.log('Passerelle WebSocket initialisée');
    }
    handleConnection(client, ...args) {
        this.journaliseur.log(`Client connecté: ${client.id}`);
    }
    handleDisconnect(client) {
        this.journaliseur.log(`Client déconnecté: ${client.id}`);
    }
    async gererRejoindreEspace(client, donnees) {
        await client.join(`espace_${donnees.espaceId}`);
        this.journaliseur.log(`Client ${client.id} a rejoint l'espace ${donnees.espaceId}`);
    }
    async gererQuitterEspace(client, donnees) {
        await client.leave(`espace_${donnees.espaceId}`);
        this.journaliseur.log(`Client ${client.id} a quitté l'espace ${donnees.espaceId}`);
    }
    diffuserNouveauMessage(espaceId, message) {
        this.serveur.to(`espace_${espaceId}`).emit('nouveauMessage', message);
    }
    diffuserNouvelArticle(espaceId, article) {
        this.serveur.to(`espace_${espaceId}`).emit('nouvelArticle', article);
    }
    diffuserMiseAJourSource(espaceId, source) {
        this.serveur.to(`espace_${espaceId}`).emit('miseAJourSource', source);
    }
};
exports.PasserelleNotifications = PasserelleNotifications;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], PasserelleNotifications.prototype, "serveur", void 0);
__decorate([
    (0, common_1.UseGuards)(garde_websocket_jwt_1.GardeWebSocketJwt),
    (0, websockets_1.SubscribeMessage)('rejoindreEspace'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], PasserelleNotifications.prototype, "gererRejoindreEspace", null);
__decorate([
    (0, common_1.UseGuards)(garde_websocket_jwt_1.GardeWebSocketJwt),
    (0, websockets_1.SubscribeMessage)('quitterEspace'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], PasserelleNotifications.prototype, "gererQuitterEspace", null);
exports.PasserelleNotifications = PasserelleNotifications = PasserelleNotifications_1 = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: {
            origin: ['http://localhost:5173'],
            credentials: false,
        },
    })
], PasserelleNotifications);
//# sourceMappingURL=passerelle-notifications.js.map