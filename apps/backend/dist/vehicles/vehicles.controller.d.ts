import { VehiclesService } from './vehicles.service';
export declare class VehiclesController {
    private readonly vehiclesService;
    constructor(vehiclesService: VehiclesService);
    createVehicle(vehicleData: any): Promise<import("./schemas/vehicle.schema").VehicleDocument>;
    getAllVehicles(): Promise<import("./schemas/vehicle.schema").VehicleDocument[]>;
    addDriver(driverData: any): Promise<import("./schemas/driver.schema").DriverDocument>;
}
