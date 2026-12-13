import { Model } from 'mongoose';
import { Site } from '../schemas';
export declare class SettingsService {
    private sites;
    constructor(sites: Model<Site>);
    get(): import("mongoose").Query<(import("mongoose").Document<unknown, {}, Site, {}, import("mongoose").DefaultSchemaOptions> & Site & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, Site, {}, import("mongoose").DefaultSchemaOptions> & Site & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, Site & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOne", {}, Site & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    save(data: object): import("mongoose").Query<import("mongoose").Document<unknown, {}, Site, {}, import("mongoose").DefaultSchemaOptions> & Site & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, import("mongoose").Document<unknown, {}, Site, {}, import("mongoose").DefaultSchemaOptions> & Site & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, Site & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOneAndUpdate", {}, Site & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
}
