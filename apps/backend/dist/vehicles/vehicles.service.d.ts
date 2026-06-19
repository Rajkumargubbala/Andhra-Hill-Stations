import { Model } from 'mongoose';
import { VehicleDocument } from './schemas/vehicle.schema';
import { DriverDocument } from './schemas/driver.schema';
export declare class VehiclesService {
    private vehicleModel;
    private driverModel;
    constructor(vehicleModel: Model<VehicleDocument>, driverModel: Model<DriverDocument>);
    createVehicle(vehicleData: any): Promise<VehicleDocument>;
    findAllVehicles(): Promise<VehicleDocument[]>;
    addDriver(driverData: any): Promise<DriverDocument>;
}
