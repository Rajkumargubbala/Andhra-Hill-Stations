import { Controller, Post, Body, Param } from '@nestjs/common';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('intent')
  async createPaymentIntent(@Body() paymentData: any) {
    return this.paymentsService.createPaymentIntent(paymentData);
  }

  @Post('verify')
  async verifyPayment(
    @Body()
    data: {
      razorpay_order_id: string;
      razorpay_payment_id: string;
      razorpay_signature: string;
    },
  ) {
    return this.paymentsService.verifyPayment(data);
  }

  @Post('wallet/add')
  async addWalletFunds(@Body() body: { userId: string; amount: number }) {
    return this.paymentsService.addWalletFunds(body.userId, body.amount);
  }
}
