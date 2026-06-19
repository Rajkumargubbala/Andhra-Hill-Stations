import { AuthService } from './auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(registerDto: any): Promise<{
        user: {
            id: import("mongoose").Types.ObjectId;
            email: string;
            firstName: string;
            lastName: string;
            role: import("@ap-tourism/shared-types").UserRole;
        };
        access_token: string;
    }>;
    login(loginDto: any): Promise<{
        user: {
            id: import("mongoose").Types.ObjectId;
            email: string;
            firstName: string;
            lastName: string;
            role: import("@ap-tourism/shared-types").UserRole;
        };
        access_token: string;
    }>;
    verifyOtp(body: {
        email: string;
        otp: string;
    }): Promise<{
        user: {
            id: import("mongoose").Types.ObjectId;
            email: string;
            firstName: string;
            lastName: string;
            role: import("@ap-tourism/shared-types").UserRole;
        };
        access_token: string;
    }>;
    resendOtp(body: {
        email: string;
    }): Promise<{
        message: string;
    }>;
}
