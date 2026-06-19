"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var PaymentsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const crypto = __importStar(require("crypto"));
const razorpay_1 = __importDefault(require("razorpay"));
const payment_schema_1 = require("./schemas/payment.schema");
const wallet_schema_1 = require("./schemas/wallet.schema");
let PaymentsService = PaymentsService_1 = class PaymentsService {
    paymentModel;
    walletModel;
    razorpay;
    logger = new common_1.Logger(PaymentsService_1.name);
    RZP_KEY_ID = 'rzp_test_YourTestKeyId';
    RZP_KEY_SECRET = 'YourTestKeySecret12345';
    constructor(paymentModel, walletModel) {
        this.paymentModel = paymentModel;
        this.walletModel = walletModel;
        this.razorpay = new razorpay_1.default({
            key_id: this.RZP_KEY_ID,
            key_secret: this.RZP_KEY_SECRET,
        });
    }
    async createPaymentIntent(paymentData) {
        try {
            const options = {
                amount: Math.round(paymentData.amount * 100),
                currency: paymentData.currency || 'INR',
                receipt: `receipt_${Date.now()}`,
            };
            const order = await this.razorpay.orders.create(options);
            const newPayment = new this.paymentModel({
                ...paymentData,
                transactionId: order.id,
                status: payment_schema_1.PaymentStatus.PENDING,
                paymentMethod: 'ONLINE'
            });
            await newPayment.save();
            return {
                orderId: order.id,
                amount: order.amount,
                currency: order.currency,
                keyId: this.RZP_KEY_ID
            };
        }
        catch (error) {
            this.logger.error('Failed to create Razorpay order', error);
            throw new common_1.BadRequestException('Payment initialization failed');
        }
    }
    async verifyPayment(data) {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = data;
        const body = razorpay_order_id + '|' + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac('sha256', this.RZP_KEY_SECRET)
            .update(body.toString())
            .digest('hex');
        if (expectedSignature !== razorpay_signature) {
            throw new common_1.BadRequestException('Invalid payment signature');
        }
        const payment = await this.paymentModel.findOne({ transactionId: razorpay_order_id });
        if (!payment)
            throw new common_1.BadRequestException('Payment record not found');
        payment.status = payment_schema_1.PaymentStatus.SUCCESS;
        payment.receiptUrl = `https://dashboard.razorpay.com/app/payments/${razorpay_payment_id}`;
        return payment.save();
    }
    async addWalletFunds(userId, amount) {
        let wallet = await this.walletModel.findOne({ userId });
        if (!wallet) {
            wallet = new this.walletModel({ userId, balance: 0 });
        }
        wallet.balance += amount;
        return wallet.save();
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = PaymentsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(payment_schema_1.Payment.name)),
    __param(1, (0, mongoose_1.InjectModel)(wallet_schema_1.Wallet.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map