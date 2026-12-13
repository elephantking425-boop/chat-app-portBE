import { Model } from 'mongoose';
import { MailService } from '../mail.service';
import { Complaint, Message } from '../schemas';
import { UploadsService } from '../uploads/uploads.service';
export declare const hashKey: (key: string) => string;
export declare class ComplaintsService {
    private complaints;
    private messages;
    private uploads;
    private mail;
    constructor(complaints: Model<Complaint>, messages: Model<Message>, uploads: UploadsService, mail: MailService);
    create(data: {
        email: string;
        subject: string;
        details: string;
    }, file?: Express.Multer.File): Promise<{
        ticketId: string;
        key: string;
        emailed: boolean;
    }>;
    findAll(): import("mongoose").Query<(import("mongoose").Document<unknown, {}, Complaint, {}, import("mongoose").DefaultSchemaOptions> & Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[], import("mongoose").Document<unknown, {}, Complaint, {}, import("mongoose").DefaultSchemaOptions> & Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "find", {}, Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    setStatus(ticketId: string, status: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, Complaint, {}, import("mongoose").DefaultSchemaOptions> & Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, Complaint, {}, import("mongoose").DefaultSchemaOptions> & Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOneAndUpdate", {}, Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    findOne(ticketId: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, Complaint, {}, import("mongoose").DefaultSchemaOptions> & Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, Complaint, {}, import("mongoose").DefaultSchemaOptions> & Complaint & {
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
    unread(): Promise<{
        ticketId: string;
        subject: string;
        count: number;
    }[]>;
}
