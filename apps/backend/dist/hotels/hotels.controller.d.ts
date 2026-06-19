import { HotelsService } from './hotels.service';
export declare class HotelsController {
    private readonly hotelsService;
    constructor(hotelsService: HotelsService);
    createHotel(hotelData: any): Promise<import("./schemas/hotel.schema").HotelDocument>;
    getAllHotels(query: any): Promise<import("./schemas/hotel.schema").HotelDocument[]>;
    addRoom(id: string, roomData: any): Promise<import("./schemas/room.schema").RoomDocument>;
    getRoomsByHotel(id: string): Promise<import("./schemas/room.schema").RoomDocument[]>;
}
