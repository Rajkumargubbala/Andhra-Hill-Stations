import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { MailService } from '../mail/mail.service';
export declare class AuthService {
    private usersService;
    private jwtService;
    private mailService;
    constructor(usersService: UsersService, jwtService: JwtService, mailService: MailService);
    private generateOtp;
    register(userData: any): Promise<{
        user: {
            id: import("mongoose").Types.ObjectId;
            email: string;
            firstName: string;
            lastName: string;
            role: import("@ap-tourism/shared-types").UserRole;
        };
        access_token: string;
    }>;
    login(loginData: any): Promise<{
        user: {
            id: import("mongoose").Types.ObjectId;
            email: string;
            firstName: string;
            lastName: string;
            role: import("@ap-tourism/shared-types").UserRole;
        };
        access_token: string;
    }>;
    verifyOtp(email: string, otp: string): Promise<{
        user: {
            id: import("mongoose").Types.ObjectId;
            email: string;
            firstName: string;
            lastName: string;
            role: import("@ap-tourism/shared-types").UserRole;
        };
        access_token: string;
    }>;
    resendOtp(email: string): Promise<{
        message: string;
    }>;
}
