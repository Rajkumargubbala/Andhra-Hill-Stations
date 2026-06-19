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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DestinationSchema = exports.Destination = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let Destination = class Destination {
    name;
    description;
    district;
    state;
    images;
    bestTimeToVisit;
    timings;
    entryFee;
    locationCoordinates;
    activities;
};
exports.Destination = Destination;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], Destination.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Destination.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Destination.prototype, "district", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, default: 'Andhra Pradesh' }),
    __metadata("design:type", String)
], Destination.prototype, "state", void 0);
__decorate([
    (0, mongoose_1.Prop)([String]),
    __metadata("design:type", Array)
], Destination.prototype, "images", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Destination.prototype, "bestTimeToVisit", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Destination.prototype, "timings", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Destination.prototype, "entryFee", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Destination.prototype, "locationCoordinates", void 0);
__decorate([
    (0, mongoose_1.Prop)([String]),
    __metadata("design:type", Array)
], Destination.prototype, "activities", void 0);
exports.Destination = Destination = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Destination);
exports.DestinationSchema = mongoose_1.SchemaFactory.createForClass(Destination);
//# sourceMappingURL=destination.schema.js.map