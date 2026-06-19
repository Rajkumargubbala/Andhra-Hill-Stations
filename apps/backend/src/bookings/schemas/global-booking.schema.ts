import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type GlobalBookingDocument = GlobalBooking & Document;

export enum BookingStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED',
}

@Schema({ timestamps: true })
export class GlobalBooking {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true })
  bookingReference: string; // E.g., APT-20231012-XYZ

  @Prop({ required: true })
  totalAmount: number;

  @Prop({ type: String, enum: BookingStatus, default: BookingStatus.PENDING })
  status: BookingStatus;

  @Prop({ type: Types.ObjectId, ref: 'Payment' })
  paymentId: Types.ObjectId;

  // Sub-bookings references
  @Prop({ type: [Types.ObjectId], ref: 'HotelBooking', default: [] })
  hotelBookings: Types.ObjectId[];

  @Prop({ type: [Types.ObjectId], ref: 'VehicleBooking', default: [] })
  vehicleBookings: Types.ObjectId[];

  @Prop({ type: [Types.ObjectId], ref: 'GuideBooking', default: [] })
  guideBookings: Types.ObjectId[];
}

export const GlobalBookingSchema = SchemaFactory.createForClass(GlobalBooking);
