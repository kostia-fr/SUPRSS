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
Object.defineProperty(exports, "__esModule", { value: true });
exports.GardeWebSocketJwt = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
let GardeWebSocketJwt = class GardeWebSocketJwt {
    constructor(serviceJwt) {
        this.serviceJwt = serviceJwt;
    }
    canActivate(context) {
        const client = context.switchToWs().getClient();
        const jeton = this.extraireJeton(client);
        if (!jeton) {
            return false;
        }
        try {
            const donneesUtilisateur = this.serviceJwt.verify(jeton);
            client.data.utilisateur = donneesUtilisateur;
            return true;
        }
        catch (_a) {
            return false;
        }
    }
    extraireJeton(client) {
        var _a;
        const autorisation = client.handshake.headers.authorization;
        if (autorisation && autorisation.startsWith('Bearer ')) {
            return autorisation.substring(7);
        }
        const jetonQuery = (_a = client.handshake.auth) === null || _a === void 0 ? void 0 : _a.token;
        if (jetonQuery) {
            return jetonQuery;
        }
        return null;
    }
};
exports.GardeWebSocketJwt = GardeWebSocketJwt;
exports.GardeWebSocketJwt = GardeWebSocketJwt = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService])
], GardeWebSocketJwt);
//# sourceMappingURL=garde-websocket-jwt.js.map