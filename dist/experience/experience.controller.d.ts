import { ItemDto } from '../items.shared';
import { ExperienceService } from './experience.service';
export declare class ExperienceController {
    private service;
    constructor(service: ExperienceService);
    findAll(): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("../schemas").Item, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[], import("mongoose").Document<unknown, {}, import("../schemas").Item, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("../schemas").Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "find", {}, import("../schemas").Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    create(dto: ItemDto): Promise<import("mongoose").Document<unknown, {}, import("../schemas").Item, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: ItemDto): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("../schemas").Item, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, import("../schemas").Item, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("../schemas").Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOneAndUpdate", {}, import("../schemas").Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    remove(id: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("../schemas").Item, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, import("../schemas").Item, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("../schemas").Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOneAndDelete", {}, import("../schemas").Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
}
