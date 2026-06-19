import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Vehicle, VehicleDocument } from './schemas/vehicle.schema';
import { Driver, DriverDocument } from './schemas/driver.schema';

@Injectable()
export class VehiclesService {
  constructor(
    @InjectModel(Vehicle.name) private vehicleModel: Model<VehicleDocument>,
    @InjectModel(Driver.name) private driverModel: Model<DriverDocument>,
  ) {}

  async createVehicle(vehicleData: any): Promise<VehicleDocument> {
    const newVehicle = new this.vehicleModel(vehicleData);
    return newVehicle.save();
  }

  async findAllVehicles(): Promise<VehicleDocument[]> {
    return this.vehicleModel.find({ isVerified: true, isAvailable: true }).exec();
  }

  async addDriver(driverData: any): Promise<DriverDocument> {
    const newDriver = new this.driverModel(driverData);
    return newDriver.save();
  }
}
