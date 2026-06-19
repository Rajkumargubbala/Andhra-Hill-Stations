"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HotelsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const hotel_schema_1 = require("./schemas/hotel.schema");
const room_schema_1 = require("./schemas/room.schema");
let HotelsService = class HotelsService {
    hotelModel;
    roomModel;
    constructor(hotelModel, roomModel) {
        this.hotelModel = hotelModel;
        this.roomModel = roomModel;
    }
    async createHotel(hotelData) {
        const newHotel = new this.hotelModel(hotelData);
        return newHotel.save();
    }
    async findAllHotels(query = {}) {
        const filter = {};
        if (query.city) {
            filter.city = { $regex: new RegExp(query.city, 'i') };
        }
        if (query.starRating) {
            filter.starRating = { $gte: Number(query.starRating) };
        }
        return this.hotelModel.find(filter).exec();
    }
    async addRoom(hotelId, roomData) {
        const hotel = await this.hotelModel.findById(hotelId);
        if (!hotel)
            throw new common_1.NotFoundException('Hotel not found');
        const newRoom = new this.roomModel({ ...roomData, hotelId });
        return newRoom.save();
    }
    async findRoomsByHotel(hotelId) {
        return this.roomModel.find({ hotelId }).exec();
    }
};
exports.HotelsService = HotelsService;
exports.HotelsService = HotelsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(hotel_schema_1.Hotel.name)),
    __param(1, (0, mongoose_1.InjectModel)(room_schema_1.Room.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], HotelsService);
//# sourceMappingURL=hotels.service.js.map