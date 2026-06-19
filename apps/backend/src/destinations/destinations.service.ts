import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Destination, DestinationDocument } from './schemas/destination.schema';

@Injectable()
export class DestinationsService {
  constructor(
    @InjectModel(Destination.name) private destinationModel: Model<DestinationDocument>
  ) {}

  async findAll(query?: string): Promise<Destination[]> {
    if (query) {
      const searchRegex = new RegExp(query, 'i');
      return this.destinationModel.find({
        $or: [
          { name: searchRegex },
          { district: searchRegex },
          { description: searchRegex }
        ]
      }).exec();
    }
    return this.destinationModel.find().exec();
  }

  async create(data: Partial<Destination>): Promise<Destination> {
    const createdDestination = new this.destinationModel(data);
    return createdDestination.save();
  }
}
