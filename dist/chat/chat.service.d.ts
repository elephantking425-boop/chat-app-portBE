import { Model } from 'mongoose';
import { Complaint, Message } from '../schemas';
export declare class ChatService {
    private complaints;
    private messages;
    constructor(complaints: Model<Complaint>, messages: Model<Message>);
    canAccess(ticketId: string, key: string): import("mongoose").Query<{
        _id: import("mongodb").ObjectId;
    } | null, import("mongoose").Document<unknown, {}, Complaint, {}, import("mongoose").DefaultSchemaOptions> & Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOne", {}, Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    markRead(ticketId: string, reader: string): Promise<void>;
    history(ticketId: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, Message, {}, import("mongoose").DefaultSchemaOptions> & Message & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[], import("mongoose").Document<unknown, {}, Message, {}, import("mongoose").DefaultSchemaOptions> & Message & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, Message & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "find", {}, Message & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    save(ticketId: string, sender: string, text: string): Promise<import("mongoose").Document<unknown, {}, Message, {}, import("mongoose").DefaultSchemaOptions> & Message & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
}
