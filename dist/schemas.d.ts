export declare class Site {
    hackerId: string;
    profile: Record<string, unknown>;
    contact: Record<string, unknown>;
    theme: Record<string, unknown>;
}
export declare class Item {
    hackerId: string;
    type: string;
    title: string;
    description?: string;
    rating?: number;
    imageUrl?: string;
    date?: Date;
    details?: string;
    approved: boolean;
    link?: string;
    fileUrl?: string;
}
export declare class Complaint {
    hackerId: string;
    ticketId: string;
    keyHash: string;
    email: string;
    subject: string;
    details: string;
    screenshotUrl?: string;
    status: string;
    openedAt?: Date;
    remindedAt?: Date;
}
export declare class Message {
    ticketId: string;
    sender: string;
    text: string;
    createdAt: Date;
    readAt?: Date;
    remindedAt?: Date;
}
export declare class Admin {
    passwordHash: string;
}
export declare const models: {
    name: string;
    schema: import("mongoose").Schema<any, import("mongoose").Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, {
        [x: number]: unknown;
        [x: symbol]: unknown;
        [x: string]: unknown;
    }, import("mongoose").Document<unknown, {}, {
        [x: number]: unknown;
        [x: symbol]: unknown;
        [x: string]: unknown;
    }, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<{
        [x: number]: unknown;
        [x: symbol]: unknown;
        [x: string]: unknown;
    } & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>, unknown, {
        [x: number]: {};
        [x: symbol]: {};
        [x: string]: {};
    } & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
}[];
