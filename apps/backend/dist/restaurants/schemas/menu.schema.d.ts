import { Document, Types } from 'mongoose';
export type MenuDocument = Menu & Document;
export declare class Menu {
    restaurantId: Types.ObjectId;
    name: string;
    description: string;
    price: number;
    category: string;
    images: string[];
    isAvailable: boolean;
    isVegetarian: boolean;
}
export declare const MenuSchema: import("mongoose").Schema<Menu, import("mongoose").Model<Menu, any, any, any, any, any, Menu>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Menu, Document<unknown, {}, Menu, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Menu & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    restaurantId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Menu, Document<unknown, {}, Menu, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Menu & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    name?: import("mongoose").SchemaDefinitionProperty<string, Menu, Document<unknown, {}, Menu, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Menu & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, Menu, Document<unknown, {}, Menu, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Menu & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    price?: import("mongoose").SchemaDefinitionProperty<number, Menu, Document<unknown, {}, Menu, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Menu & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    category?: import("mongoose").SchemaDefinitionProperty<string, Menu, Document<unknown, {}, Menu, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Menu & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    images?: import("mongoose").SchemaDefinitionProperty<string[], Menu, Document<unknown, {}, Menu, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Menu & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isAvailable?: import("mongoose").SchemaDefinitionProperty<boolean, Menu, Document<unknown, {}, Menu, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Menu & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isVegetarian?: import("mongoose").SchemaDefinitionProperty<boolean, Menu, Document<unknown, {}, Menu, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Menu & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Menu>;
