import { Model } from 'mongoose';
import { Destination, DestinationDocument } from './schemas/destination.schema';
export declare class DestinationsService {
    private destinationModel;
    constructor(destinationModel: Model<DestinationDocument>);
    findAll(query?: string): Promise<Destination[]>;
    create(data: Partial<Destination>): Promise<Destination>;
}
