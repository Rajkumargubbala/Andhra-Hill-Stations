import { BookingsService } from './bookings.service';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    createBooking(bookingData: any): Promise<import("./schemas/global-booking.schema").GlobalBookingDocument>;
    getBookingsByUser(userId: string): Promise<import("./schemas/global-booking.schema").GlobalBookingDocument[]>;
    getBookingById(id: string): Promise<import("./schemas/global-booking.schema").GlobalBookingDocument>;
}
