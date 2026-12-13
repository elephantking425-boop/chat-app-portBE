import { OnGatewayInit } from '@nestjs/websockets';
import { JwtService } from '@nestjs/jwt';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';
export declare class ChatGateway implements OnGatewayInit {
    private chat;
    private jwt;
    server: Server;
    constructor(chat: ChatService, jwt: JwtService);
    afterInit(server: Server): void;
    private room;
    join(socket: Socket, body: any): Promise<(import("mongoose").Document<unknown, {}, import("../schemas").Message, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Message & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[]>;
    send(socket: Socket, body: any): Promise<void>;
    read(socket: Socket, body: any): Promise<void>;
}
