import { Controller, Get, Post, Body } from '@nestjs/common';
import { VehiclesService } from './vehicles.service';

@Controller('vehicles')
export class VehiclesController {
  constructor(private readonly vehiclesService: VehiclesService) {}

  @Post()
  async createVehicle(@Body() vehicleData: any) {
    return this.vehiclesService.createVehicle(vehicleData);
  }

  @Get()
  async getAllVehicles() {
    return this.vehiclesService.findAllVehicles();
  }

  @Post('drivers')
  async addDriver(@Body() driverData: any) {
    return this.vehiclesService.addDriver(driverData);
  }
}
