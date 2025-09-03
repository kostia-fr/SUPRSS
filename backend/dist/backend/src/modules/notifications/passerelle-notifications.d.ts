import { OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
export declare class PasserelleNotifications implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
    serveur: Server;
    private readonly journaliseur;
    afterInit(serveur: Server): void;
    handleConnection(client: Socket, ...args: any[]): void;
    handleDisconnect(client: Socket): void;
    gererRejoindreEspace(client: Socket, donnees: {
        espaceId: string;
    }): Promise<void>;
    gererQuitterEspace(client: Socket, donnees: {
        espaceId: string;
    }): Promise<void>;
    diffuserNouveauMessage(espaceId: number, message: any): void;
    diffuserNouvelArticle(espaceId: number, article: any): void;
    diffuserMiseAJourSource(espaceId: number, source: any): void;
}
