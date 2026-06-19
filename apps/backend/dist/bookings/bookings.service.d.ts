import { Model } from 'mongoose';
import { GlobalBookingDocument } from './schemas/global-booking.schema';
export declare class BookingsService {
    private bookingModel;
    constructor(bookingModel: Model<GlobalBookingDocument>);
    createBooking(bookingData: any): Promise<GlobalBookingDocument>;
    findBookingsByUser(userId: string): Promise<GlobalBookingDocument[]>;
    findBookingById(id: string): Promise<GlobalBookingDocument>;
}
