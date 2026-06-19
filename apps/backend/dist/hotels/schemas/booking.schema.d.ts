import { Document, Types } from 'mongoose';
export type HotelBookingDocument = HotelBooking & Document;
export declare enum BookingStatus {
    PENDING = "PENDING",
    CONFIRMED = "CONFIRMED",
    CANCELLED = "CANCELLED",
    COMPLETED = "COMPLETED"
}
export declare class HotelBooking {
    userId: Types.ObjectId;
    hotelId: Types.ObjectId;
    roomId: Types.ObjectId;
    checkInDate: Date;
    checkOutDate: Date;
    totalPrice: number;
    status: BookingStatus;
    paymentId: string;
}
export declare const HotelBookingSchema: import("mongoose").Schema<HotelBooking, import("mongoose").Model<HotelBooking, any, any, any, any, any, HotelBooking>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, HotelBooking, Document<unknown, {}, HotelBooking, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<HotelBooking & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    userId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, HotelBooking, Document<unknown, {}, HotelBooking, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<HotelBooking & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    hotelId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, HotelBooking, Document<unknown, {}, HotelBooking, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<HotelBooking & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    roomId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, HotelBooking, Document<unknown, {}, HotelBooking, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<HotelBooking & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    checkInDate?: import("mongoose").SchemaDefinitionProperty<Date, HotelBooking, Document<unknown, {}, HotelBooking, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<HotelBooking & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    checkOutDate?: import("mongoose").SchemaDefinitionProperty<Date, HotelBooking, Document<unknown, {}, HotelBooking, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<HotelBooking & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalPrice?: import("mongoose").SchemaDefinitionProperty<number, HotelBooking, Document<unknown, {}, HotelBooking, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<HotelBooking & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<BookingStatus, HotelBooking, Document<unknown, {}, HotelBooking, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<HotelBooking & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    paymentId?: import("mongoose").SchemaDefinitionProperty<string, HotelBooking, Document<unknown, {}, HotelBooking, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<HotelBooking & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, HotelBooking>;
