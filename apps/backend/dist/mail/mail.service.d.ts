export declare class MailService {
    private transporter;
    private readonly logger;
    constructor();
    private init;
    sendOtpEmail(to: string, otp: string): Promise<void>;
}
