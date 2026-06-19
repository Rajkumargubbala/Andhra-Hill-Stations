import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { HotelsService } from './hotels.service';

@Controller('hotels')
export class HotelsController {
  constructor(private readonly hotelsService: HotelsService) {}

  @Post()
  async createHotel(@Body() hotelData: any) {
    return this.hotelsService.createHotel(hotelData);
  }

  @Get()
  async getAllHotels(@Query() query: any) {
    return this.hotelsService.findAllHotels(query);
  }

  @Post(':id/rooms')
  async addRoom(@Param('id') id: string, @Body() roomData: any) {
    return this.hotelsService.addRoom(id, roomData);
  }

  @Get(':id/rooms')
  async getRoomsByHotel(@Param('id') id: string) {
    return this.hotelsService.findRoomsByHotel(id);
  }
}
