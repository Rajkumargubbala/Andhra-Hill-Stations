import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { BookingsService } from './bookings.service';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  async createBooking(@Body() bookingData: any) {
    return this.bookingsService.createBooking(bookingData);
  }

  @Get('user/:userId')
  async getBookingsByUser(@Param('userId') userId: string) {
    return this.bookingsService.findBookingsByUser(userId);
  }

  @Get(':id')
  async getBookingById(@Param('id') id: string) {
    return this.bookingsService.findBookingById(id);
  }
}
