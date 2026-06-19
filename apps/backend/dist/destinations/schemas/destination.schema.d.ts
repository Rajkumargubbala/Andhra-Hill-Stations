import { Document } from 'mongoose';
export type DestinationDocument = Destination & Document;
export declare class Destination {
    name: string;
    description: string;
    district: string;
    state: string;
    images: string[];
    bestTimeToVisit: string;
    timings: string;
    entryFee: string;
    locationCoordinates: string;
    activities: string[];
}
export declare const DestinationSchema: import("mongoose").Schema<Destination, import("mongoose").Model<Destination, any, any, any, any, any, Destination>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Destination, Document<unknown, {}, Destination, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Destination & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Destination, Document<unknown, {}, Destination, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Destination & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, Destination, Document<unknown, {}, Destination, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Destination & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    district?: import("mongoose").SchemaDefinitionProperty<string, Destination, Document<unknown, {}, Destination, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Destination & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    state?: import("mongoose").SchemaDefinitionProperty<string, Destination, Document<unknown, {}, Destination, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Destination & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    images?: import("mongoose").SchemaDefinitionProperty<string[], Destination, Document<unknown, {}, Destination, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Destination & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    bestTimeToVisit?: import("mongoose").SchemaDefinitionProperty<string, Destination, Document<unknown, {}, Destination, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Destination & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    timings?: import("mongoose").SchemaDefinitionProperty<string, Destination, Document<unknown, {}, Destination, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Destination & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    entryFee?: import("mongoose").SchemaDefinitionProperty<string, Destination, Document<unknown, {}, Destination, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Destination & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    locationCoordinates?: import("mongoose").SchemaDefinitionProperty<string, Destination, Document<unknown, {}, Destination, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Destination & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    activities?: import("mongoose").SchemaDefinitionProperty<string[], Destination, Document<unknown, {}, Destination, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Destination & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Destination>;
