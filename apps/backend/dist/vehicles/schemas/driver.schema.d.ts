import { Document, Types } from 'mongoose';
export type DriverDocument = Driver & Document;
export declare class Driver {
    vendorId: Types.ObjectId;
    firstName: string;
    lastName: string;
    licenseNumber: string;
    phoneNumber: string;
    isVerified: boolean;
    languages: string[];
}
export declare const DriverSchema: import("mongoose").Schema<Driver, import("mongoose").Model<Driver, any, any, any, any, any, Driver>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Driver, Document<unknown, {}, Driver, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Driver & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    vendorId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Driver, Document<unknown, {}, Driver, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Driver & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    firstName?: import("mongoose").SchemaDefinitionProperty<string, Driver, Document<unknown, {}, Driver, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Driver & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    lastName?: import("mongoose").SchemaDefinitionProperty<string, Driver, Document<unknown, {}, Driver, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Driver & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    licenseNumber?: import("mongoose").SchemaDefinitionProperty<string, Driver, Document<unknown, {}, Driver, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Driver & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    phoneNumber?: import("mongoose").SchemaDefinitionProperty<string, Driver, Document<unknown, {}, Driver, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Driver & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isVerified?: import("mongoose").SchemaDefinitionProperty<boolean, Driver, Document<unknown, {}, Driver, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Driver & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    languages?: import("mongoose").SchemaDefinitionProperty<string[], Driver, Document<unknown, {}, Driver, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Driver & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Driver>;
