import { Model } from 'mongoose';
import { PaymentDocument } from './schemas/payment.schema';
import { WalletDocument } from './schemas/wallet.schema';
export declare class PaymentsService {
    private paymentModel;
    private walletModel;
    private razorpay;
    private readonly logger;
    private readonly RZP_KEY_ID;
    private readonly RZP_KEY_SECRET;
    constructor(paymentModel: Model<PaymentDocument>, walletModel: Model<WalletDocument>);
    createPaymentIntent(paymentData: any): Promise<any>;
    verifyPayment(data: {
        razorpay_order_id: string;
        razorpay_payment_id: string;
        razorpay_signature: string;
    }): Promise<PaymentDocument>;
    addWalletFunds(userId: string, amount: number): Promise<WalletDocument>;
}
