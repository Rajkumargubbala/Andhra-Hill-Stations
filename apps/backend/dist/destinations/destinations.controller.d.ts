import { DestinationsService } from './destinations.service';
import { Destination } from './schemas/destination.schema';
export declare class DestinationsController {
    private readonly destinationsService;
    constructor(destinationsService: DestinationsService);
    findAll(search?: string, location?: string): Promise<Destination[]>;
    create(createData: Partial<Destination>): Promise<Destination>;
}
