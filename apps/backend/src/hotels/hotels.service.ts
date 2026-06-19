import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Hotel, HotelDocument } from './schemas/hotel.schema';
import { Room, RoomDocument } from './schemas/room.schema';

@Injectable()
export class HotelsService {
  constructor(
    @InjectModel(Hotel.name) private hotelModel: Model<HotelDocument>,
    @InjectModel(Room.name) private roomModel: Model<RoomDocument>,
  ) {}

  async createHotel(hotelData: any): Promise<HotelDocument> {
    const newHotel = new this.hotelModel(hotelData);
    return newHotel.save();
  }

  async findAllHotels(query: any = {}): Promise<HotelDocument[]> {
    const filter: any = {};
    if (query.city) {
      filter.city = { $regex: new RegExp(query.city, 'i') };
    }
    if (query.starRating) {
      filter.starRating = { $gte: Number(query.starRating) };
    }
    return this.hotelModel.find(filter).exec();
  }

  async addRoom(hotelId: string, roomData: any): Promise<RoomDocument> {
    const hotel = await this.hotelModel.findById(hotelId);
    if (!hotel) throw new NotFoundException('Hotel not found');

    const newRoom = new this.roomModel({ ...roomData, hotelId });
    return newRoom.save();
  }

  async findRoomsByHotel(hotelId: string): Promise<RoomDocument[]> {
    return this.roomModel.find({ hotelId }).exec();
  }
}
