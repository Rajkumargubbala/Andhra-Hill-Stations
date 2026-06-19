import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as crypto from 'crypto';
import Razorpay from 'razorpay';
import { Payment, PaymentDocument, PaymentStatus } from './schemas/payment.schema';
import { Wallet, WalletDocument } from './schemas/wallet.schema';

@Injectable()
export class PaymentsService {
  private razorpay: any;
  private readonly logger = new Logger(PaymentsService.name);
  
  // Hardcoded test keys for development per implementation plan
  private readonly RZP_KEY_ID = 'rzp_test_YourTestKeyId';
  private readonly RZP_KEY_SECRET = 'YourTestKeySecret12345';

  constructor(
    @InjectModel(Payment.name) private paymentModel: Model<PaymentDocument>,
    @InjectModel(Wallet.name) private walletModel: Model<WalletDocument>,
  ) {
    this.razorpay = new Razorpay({
      key_id: this.RZP_KEY_ID,
      key_secret: this.RZP_KEY_SECRET,
    });
  }

  async createPaymentIntent(paymentData: any): Promise<any> {
    try {
      // Amount in paise (multiply by 100)
      const options = {
        amount: Math.round(paymentData.amount * 100),
        currency: paymentData.currency || 'INR',
        receipt: `receipt_${Date.now()}`,
      };

      const order = await this.razorpay.orders.create(options);

      const newPayment = new this.paymentModel({ 
        ...paymentData, 
        transactionId: order.id, 
        status: PaymentStatus.PENDING,
        paymentMethod: 'ONLINE' 
      });
      await newPayment.save();

      return { 
        orderId: order.id, 
        amount: order.amount, 
        currency: order.currency, 
        keyId: this.RZP_KEY_ID 
      };
    } catch (error) {
      this.logger.error('Failed to create Razorpay order', error);
      throw new BadRequestException('Payment initialization failed');
    }
  }

  async verifyPayment(data: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }): Promise<PaymentDocument> {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = data;

    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', this.RZP_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      throw new BadRequestException('Invalid payment signature');
    }

    const payment = await this.paymentModel.findOne({ transactionId: razorpay_order_id });
    if (!payment) throw new BadRequestException('Payment record not found');
    
    payment.status = PaymentStatus.SUCCESS;
    // Save the actual payment ID as well
    payment.receiptUrl = `https://dashboard.razorpay.com/app/payments/${razorpay_payment_id}`;
    return payment.save();
  }

  async addWalletFunds(userId: string, amount: number): Promise<WalletDocument> {
    let wallet = await this.walletModel.findOne({ userId });
    if (!wallet) {
      wallet = new this.walletModel({ userId, balance: 0 });
    }
    wallet.balance += amount;
    return wallet.save();
  }
}

