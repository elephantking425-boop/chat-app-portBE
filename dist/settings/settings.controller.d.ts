import { SettingsService } from './settings.service';
declare class SettingsDto {
    profile?: Record<string, unknown>;
    contact?: Record<string, unknown>;
    theme?: Record<string, unknown>;
}
export declare class SettingsController {
    private settings;
    constructor(settings: SettingsService);
    get(): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("../schemas").Site, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Site & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, import("../schemas").Site, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Site & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("../schemas").Site & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOne", {}, import("../schemas").Site & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    save(dto: SettingsDto): import("mongoose").Query<import("mongoose").Document<unknown, {}, import("../schemas").Site, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Site & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, import("mongoose").Document<unknown, {}, import("../schemas").Site, {}, import("mongoose").DefaultSchemaOptions> & import("../schemas").Site & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("../schemas").Site & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOneAndUpdate", {}, import("../schemas").Site & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
}
export {};
