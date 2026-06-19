import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { GlobalBooking, GlobalBookingSchema } from './schemas/global-booking.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: GlobalBooking.name, schema: GlobalBookingSchema }]),
  ],
  providers: [BookingsService],
  controllers: [BookingsController]
})
export class BookingsModule {}
