import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getAllUsers(): Promise<import("./schemas/user.schema").UserDocument[]>;
    updateVendorStatus(id: string, status: string): Promise<import("./schemas/user.schema").UserDocument | null>;
}
