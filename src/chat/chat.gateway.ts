import { ConnectedSocket, MessageBody, OnGatewayInit, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { JwtService } from '@nestjs/jwt';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';

@WebSocketGateway({ cors: { origin: process.env.CLIENT_URL, credentials: true } })
export class ChatGateway implements OnGatewayInit {
  @WebSocketServer() server!: Server;

  constructor(private chat: ChatService, private jwt: JwtService) {}

  // visitor: ticketId + key. admin: login cookie.
  afterInit(server: Server) {
    server.use(async (socket, next) => {
      const { ticketId, key } = socket.handshake.auth;
      if (typeof ticketId === 'string' && typeof key === 'string') {
        if (await this.chat.canAccess(ticketId, key)) {
          socket.data = { sender: 'visitor', ticketId };
          return next();
        }
      } else {
        const token = /(?:^|; )admin_token=([^;]+)/.exec(socket.handshake.headers.cookie || '')?.[1];
        try {
          this.jwt.verify(token!, { secret: process.env.JWT_SECRET });
          socket.data = { sender: 'admin' };
          return next();
        } catch {}
      }
      next(new Error('Unauthorized'));
    });
  }

  // visitors can only ever reach their own ticket
  private room(socket: Socket, ticketId: unknown): string | null {
    if (socket.data.sender === 'visitor') return socket.data.ticketId;
    return typeof ticketId === 'string' ? ticketId : null;
  }

  @SubscribeMessage('join')
  async join(@ConnectedSocket() socket: Socket, @MessageBody() body: any) {
    const id = this.room(socket, body?.ticketId);
    if (!id) return [];
    await socket.join(id);
    return this.chat.history(id);
  }

  @SubscribeMessage('message')
  async send(@ConnectedSocket() socket: Socket, @MessageBody() body: any) {
    const id = this.room(socket, body?.ticketId);
    const text = typeof body?.text === 'string' ? body.text.trim().slice(0, 2000) : '';
    if (!id || !text) return;
    const message = await this.chat.save(id, socket.data.sender, text);
    this.server.to(id).emit('message', message);
  }
    @SubscribeMessage('read')
  async read(@ConnectedSocket() socket: Socket, @MessageBody() body: any) {
    const id = this.room(socket, body?.ticketId);
    if (!id) return;
    await this.chat.markRead(id, socket.data.sender);
    this.server.to(id).emit('seen', { by: socket.data.sender });
  }

}