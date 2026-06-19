import { Controller, Get, Post, Body, Query, ConflictException } from '@nestjs/common';
import { DestinationsService } from './destinations.service';
import { Destination } from './schemas/destination.schema';

@Controller('destinations')
export class DestinationsController {
  constructor(private readonly destinationsService: DestinationsService) {}

  @Get()
  async findAll(@Query('search') search?: string, @Query('location') location?: string) {
    // Check if the frontend sends `location` or `city` as query param for unified searching
    const query = search || location;
    return this.destinationsService.findAll(query);
  }

  @Post()
  async create(@Body() createData: Partial<Destination>) {
    try {
      return await this.destinationsService.create(createData);
    } catch (error: any) {
      if (error.code === 11000) {
        throw new ConflictException('A destination with this name already exists.');
      }
      throw error;
    }
  }
}
