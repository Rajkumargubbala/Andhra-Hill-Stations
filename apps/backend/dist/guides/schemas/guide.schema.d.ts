import { Document, Types } from 'mongoose';
export type GuideDocument = Guide & Document;
export declare class Guide {
    userId: Types.ObjectId;
    experienceYears: number;
    languages: string[];
    specialties: string[];
    pricePerDay: number;
    isVerified: boolean;
    certificationNumber: string;
    isAvailable: boolean;
    rating: number;
}
export declare const GuideSchema: import("mongoose").Schema<Guide, import("mongoose").Model<Guide, any, any, any, any, any, Guide>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Guide, Document<unknown, {}, Guide, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Guide & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    userId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Guide, Document<unknown, {}, Guide, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Guide & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    experienceYears?: import("mongoose").SchemaDefinitionProperty<number, Guide, Document<unknown, {}, Guide, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Guide & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    languages?: import("mongoose").SchemaDefinitionProperty<string[], Guide, Document<unknown, {}, Guide, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Guide & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    specialties?: import("mongoose").SchemaDefinitionProperty<string[], Guide, Document<unknown, {}, Guide, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Guide & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    pricePerDay?: import("mongoose").SchemaDefinitionProperty<number, Guide, Document<unknown, {}, Guide, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Guide & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isVerified?: import("mongoose").SchemaDefinitionProperty<boolean, Guide, Document<unknown, {}, Guide, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Guide & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    certificationNumber?: import("mongoose").SchemaDefinitionProperty<string, Guide, Document<unknown, {}, Guide, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Guide & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isAvailable?: import("mongoose").SchemaDefinitionProperty<boolean, Guide, Document<unknown, {}, Guide, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Guide & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    rating?: import("mongoose").SchemaDefinitionProperty<number, Guide, Document<unknown, {}, Guide, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Guide & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Guide>;
