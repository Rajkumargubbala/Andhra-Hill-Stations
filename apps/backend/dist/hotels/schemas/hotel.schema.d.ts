import { Document, Types } from 'mongoose';
export type HotelDocument = Hotel & Document;
export declare class Hotel {
    name: string;
    description: string;
    vendorId: Types.ObjectId;
    district: string;
    address: string;
    images: string[];
    amenities: string[];
    isVerified: boolean;
    rating: number;
    cancellationPolicy: string;
}
export declare const HotelSchema: import("mongoose").Schema<Hotel, import("mongoose").Model<Hotel, any, any, any, any, any, Hotel>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Hotel, Document<unknown, {}, Hotel, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Hotel & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Hotel, Document<unknown, {}, Hotel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Hotel & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, Hotel, Document<unknown, {}, Hotel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Hotel & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    vendorId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Hotel, Document<unknown, {}, Hotel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Hotel & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    district?: import("mongoose").SchemaDefinitionProperty<string, Hotel, Document<unknown, {}, Hotel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Hotel & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    address?: import("mongoose").SchemaDefinitionProperty<string, Hotel, Document<unknown, {}, Hotel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Hotel & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    images?: import("mongoose").SchemaDefinitionProperty<string[], Hotel, Document<unknown, {}, Hotel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Hotel & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    amenities?: import("mongoose").SchemaDefinitionProperty<string[], Hotel, Document<unknown, {}, Hotel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Hotel & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isVerified?: import("mongoose").SchemaDefinitionProperty<boolean, Hotel, Document<unknown, {}, Hotel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Hotel & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    rating?: import("mongoose").SchemaDefinitionProperty<number, Hotel, Document<unknown, {}, Hotel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Hotel & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    cancellationPolicy?: import("mongoose").SchemaDefinitionProperty<string, Hotel, Document<unknown, {}, Hotel, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Hotel & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Hotel>;
