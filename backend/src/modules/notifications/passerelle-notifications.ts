import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketServer,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Logger, UseGuards } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { GardeWebSocketJwt } from './garde-websocket-jwt';

@WebSocketGateway({
  cors: {
    origin: ['http://localhost:5173'],
    credentials: false,
  },
})
export class PasserelleNotifications implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() serveur: Server;
  private readonly journaliseur = new Logger(PasserelleNotifications.name);

  afterInit(serveur: Server) {
    this.journaliseur.log('Passerelle WebSocket initialisée');
  }

  handleConnection(client: Socket, ...args: any[]) {
    this.journaliseur.log(`Client connecté: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.journaliseur.log(`Client déconnecté: ${client.id}`);
  }

  @UseGuards(GardeWebSocketJwt)
  @SubscribeMessage('rejoindreEspace')
  async gererRejoindreEspace(@ConnectedSocket() client: Socket, @MessageBody() donnees: { espaceId: string }) {
    await client.join(`espace_${donnees.espaceId}`);
    this.journaliseur.log(`Client ${client.id} a rejoint l'espace ${donnees.espaceId}`);
  }

  @UseGuards(GardeWebSocketJwt)
  @SubscribeMessage('quitterEspace')
  async gererQuitterEspace(@ConnectedSocket() client: Socket, @MessageBody() donnees: { espaceId: string }) {
    await client.leave(`espace_${donnees.espaceId}`);
    this.journaliseur.log(`Client ${client.id} a quitté l'espace ${donnees.espaceId}`);
  }

  diffuserNouveauMessage(espaceId: number, message: any) {
    this.serveur.to(`espace_${espaceId}`).emit('nouveauMessage', message);
  }

  diffuserNouvelArticle(espaceId: number, article: any) {
    this.serveur.to(`espace_${espaceId}`).emit('nouvelArticle', article);
  }

  diffuserMiseAJourSource(espaceId: number, source: any) {
    this.serveur.to(`espace_${espaceId}`).emit('miseAJourSource', source);
  }
}