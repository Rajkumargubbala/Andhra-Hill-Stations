import { Document, Types } from 'mongoose';
export type GlobalBookingDocument = GlobalBooking & Document;
export declare enum BookingStatus {
    PENDING = "PENDING",
    CONFIRMED = "CONFIRMED",
    CANCELLED = "CANCELLED",
    COMPLETED = "COMPLETED"
}
export declare class GlobalBooking {
    userId: Types.ObjectId;
    bookingReference: string;
    totalAmount: number;
    status: BookingStatus;
    paymentId: Types.ObjectId;
    hotelBookings: Types.ObjectId[];
    vehicleBookings: Types.ObjectId[];
    guideBookings: Types.ObjectId[];
}
export declare const GlobalBookingSchema: import("mongoose").Schema<GlobalBooking, import("mongoose").Model<GlobalBooking, any, any, any, any, any, GlobalBooking>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, GlobalBooking, Document<unknown, {}, GlobalBooking, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<GlobalBooking & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    userId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, GlobalBooking, Document<unknown, {}, GlobalBooking, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalBooking & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    bookingReference?: import("mongoose").SchemaDefinitionProperty<string, GlobalBooking, Document<unknown, {}, GlobalBooking, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalBooking & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    totalAmount?: import("mongoose").SchemaDefinitionProperty<number, GlobalBooking, Document<unknown, {}, GlobalBooking, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalBooking & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<BookingStatus, GlobalBooking, Document<unknown, {}, GlobalBooking, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalBooking & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    paymentId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, GlobalBooking, Document<unknown, {}, GlobalBooking, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalBooking & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    hotelBookings?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId[], GlobalBooking, Document<unknown, {}, GlobalBooking, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalBooking & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    vehicleBookings?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId[], GlobalBooking, Document<unknown, {}, GlobalBooking, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalBooking & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    guideBookings?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId[], GlobalBooking, Document<unknown, {}, GlobalBooking, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<GlobalBooking & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, GlobalBooking>;
