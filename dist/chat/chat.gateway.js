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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const jwt_1 = require("@nestjs/jwt");
const socket_io_1 = require("socket.io");
const chat_service_1 = require("./chat.service");
let ChatGateway = class ChatGateway {
    chat;
    jwt;
    server;
    constructor(chat, jwt) {
        this.chat = chat;
        this.jwt = jwt;
    }
    afterInit(server) {
        server.use(async (socket, next) => {
            const { ticketId, key } = socket.handshake.auth;
            if (typeof ticketId === 'string' && typeof key === 'string') {
                if (await this.chat.canAccess(ticketId, key)) {
                    socket.data = { sender: 'visitor', ticketId };
                    return next();
                }
            }
            else {
                const token = /(?:^|; )admin_token=([^;]+)/.exec(socket.handshake.headers.cookie || '')?.[1];
                try {
                    this.jwt.verify(token, { secret: process.env.JWT_SECRET });
                    socket.data = { sender: 'admin' };
                    return next();
                }
                catch { }
            }
            next(new Error('Unauthorized'));
        });
    }
    room(socket, ticketId) {
        if (socket.data.sender === 'visitor')
            return socket.data.ticketId;
        return typeof ticketId === 'string' ? ticketId : null;
    }
    async join(socket, body) {
        const id = this.room(socket, body?.ticketId);
        if (!id)
            return [];
        await socket.join(id);
        return this.chat.history(id);
    }
    async send(socket, body) {
        const id = this.room(socket, body?.ticketId);
        const text = typeof body?.text === 'string' ? body.text.trim().slice(0, 2000) : '';
        if (!id || !text)
            return;
        const message = await this.chat.save(id, socket.data.sender, text);
        this.server.to(id).emit('message', message);
    }
    async read(socket, body) {
        const id = this.room(socket, body?.ticketId);
        if (!id)
            return;
        await this.chat.markRead(id, socket.data.sender);
        this.server.to(id).emit('seen', { by: socket.data.sender });
    }
};
exports.ChatGateway = ChatGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], ChatGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('join'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "join", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('message'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "send", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('read'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], ChatGateway.prototype, "read", null);
exports.ChatGateway = ChatGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({ cors: { origin: process.env.CLIENT_URL, credentials: true } }),
    __metadata("design:paramtypes", [chat_service_1.ChatService, jwt_1.JwtService])
], ChatGateway);
//# sourceMappingURL=chat.gateway.js.map