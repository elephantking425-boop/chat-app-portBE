import { ComplaintsService } from './complaints.service';
declare class ComplaintDto {
    email: string;
    subject: string;
    details: string;
}
declare class StatusDto {
    status: string;
}
export declare class ComplaintsController {
    private service;
    constructor(service: ComplaintsService);
    create(dto: ComplaintDto, file?: Express.Multer.File): Promise<{
        ticketId: string;
        key: string;
        emailed: boolean;
    }>;
    findAll(): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("../schemas").Complaint, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[], import("mongoose").Document<unknown, {}, import("../schemas").Complaint, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("../schemas").Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "find", {}, import("../schemas").Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    unread(): Promise<{
        ticketId: string;
        subject: string;
        count: number;
    }[]>;
    findOne(ticketId: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("../schemas").Complaint, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, import("../schemas").Complaint, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("../schemas").Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOne", {}, import("../schemas").Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    setStatus(ticketId: string, dto: StatusDto): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("../schemas").Complaint, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, import("../schemas").Complaint, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("../schemas").Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOneAndUpdate", {}, import("../schemas").Complaint & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
}
export {};
