import { Model } from 'mongoose';
import { HotelDocument } from './schemas/hotel.schema';
import { RoomDocument } from './schemas/room.schema';
export declare class HotelsService {
    private hotelModel;
    private roomModel;
    constructor(hotelModel: Model<HotelDocument>, roomModel: Model<RoomDocument>);
    createHotel(hotelData: any): Promise<HotelDocument>;
    findAllHotels(query?: any): Promise<HotelDocument[]>;
    addRoom(hotelId: string, roomData: any): Promise<RoomDocument>;
    findRoomsByHotel(hotelId: string): Promise<RoomDocument[]>;
}
