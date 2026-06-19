import { PaymentsService } from './payments.service';
export declare class PaymentsController {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    createPaymentIntent(paymentData: any): Promise<any>;
    verifyPayment(data: {
        razorpay_order_id: string;
        razorpay_payment_id: string;
        razorpay_signature: string;
    }): Promise<import("./schemas/payment.schema").PaymentDocument>;
    addWalletFunds(body: {
        userId: string;
        amount: number;
    }): Promise<import("./schemas/wallet.schema").WalletDocument>;
}
