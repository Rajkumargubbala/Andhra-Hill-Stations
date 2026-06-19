import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { GlobalBooking, GlobalBookingDocument } from './schemas/global-booking.schema';

@Injectable()
export class BookingsService {
  constructor(
    @InjectModel(GlobalBooking.name) private bookingModel: Model<GlobalBookingDocument>,
  ) {}

  async createBooking(bookingData: any): Promise<GlobalBookingDocument> {
    const bookingReference = `APT-${new Date().toISOString().split('T')[0].replace(/-/g, '')}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    const newBooking = new this.bookingModel({ ...bookingData, bookingReference });
    return newBooking.save();
  }

  async findBookingsByUser(userId: string): Promise<GlobalBookingDocument[]> {
    return this.bookingModel.find({ userId }).exec();
  }

  async findBookingById(id: string): Promise<GlobalBookingDocument> {
    const booking = await this.bookingModel.findById(id).exec();
    if (!booking) throw new NotFoundException('Booking not found');
    return booking;
  }
}
