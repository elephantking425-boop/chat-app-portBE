import { Model } from 'mongoose';
import { Item } from './schemas';
export declare class ItemDto {
    title: string;
    description?: string;
    rating?: number;
    imageUrl?: string;
    date?: string;
    details?: string;
    link?: string;
    fileUrl?: string;
}
export declare class ItemsService {
    private model;
    private type;
    constructor(model: Model<Item>, type: string);
    findAll(): import("mongoose").Query<(import("mongoose").Document<unknown, {}, Item, {}, import("mongoose").DefaultSchemaOptions> & Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[], import("mongoose").Document<unknown, {}, Item, {}, import("mongoose").DefaultSchemaOptions> & Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "find", {}, Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    create(dto: ItemDto): Promise<import("mongoose").Document<unknown, {}, Item, {}, import("mongoose").DefaultSchemaOptions> & Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: ItemDto): import("mongoose").Query<(import("mongoose").Document<unknown, {}, Item, {}, import("mongoose").DefaultSchemaOptions> & Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, Item, {}, import("mongoose").DefaultSchemaOptions> & Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOneAndUpdate", {}, Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    remove(id: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, Item, {}, import("mongoose").DefaultSchemaOptions> & Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, Item, {}, import("mongoose").DefaultSchemaOptions> & Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOneAndDelete", {}, Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    findAllAdmin(): import("mongoose").Query<(import("mongoose").Document<unknown, {}, Item, {}, import("mongoose").DefaultSchemaOptions> & Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[], import("mongoose").Document<unknown, {}, Item, {}, import("mongoose").DefaultSchemaOptions> & Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "find", {}, Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    submit(d: {
        name: string;
        text: string;
        rating: number;
    }): Promise<import("mongoose").Document<unknown, {}, Item, {}, import("mongoose").DefaultSchemaOptions> & Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    approve(id: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, Item, {}, import("mongoose").DefaultSchemaOptions> & Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, Item, {}, import("mongoose").DefaultSchemaOptions> & Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "findOneAndUpdate", {}, Item & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
}
