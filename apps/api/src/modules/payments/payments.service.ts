import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { PaymentGatewayService } from '../../services/payment-gateway.service';

@Injectable()
export class PaymentsService {
  constructor(
    private prisma: PrismaService,
    private paymentGateway: PaymentGatewayService,
  ) {}

  async initializePayment(userId: string, data: any) {
    const { amount, provider, cardId, planId, returnUrl } = data;

    // Create payment record in DB
    const payment = await this.prisma.payment.create({
      data: {
        userId,
        amount,
        provider: provider || 'vnpay',
        status: 'pending',
        cardId: cardId || null,
        planId: planId || null,
      },
    });

    // Route to correct payment gateway
    let gatewayResult: any = { paymentUrl: null };
    const callbackUrl = returnUrl || `${process.env.APP_URL || 'http://localhost:3000'}/checkout/confirmation`;

    if (provider === 'momo') {
      gatewayResult = await this.paymentGateway.createMomoPayment(
        payment.id,
        amount,
        `Thanh toán WeddingCard - ${planId || 'upgrade'}`,
        callbackUrl,
      );
    } else {
      // Default: VNPay
      gatewayResult = await this.paymentGateway.createVnPayPayment(
        payment.id,
        amount,
        '',
        `Thanh toán WeddingCard - ${planId || 'upgrade'}`,
        callbackUrl,
      );
    }

    return {
      paymentId: payment.id,
      paymentUrl: gatewayResult.paymentUrl || null,
      provider,
      amount,
    };
  }

  async confirmPayment(paymentId: string, transactionId: string) {
    return this.prisma.payment.update({
      where: { id: paymentId },
      data: {
        status: 'completed',
        transactionId,
        completedAt: new Date(),
      },
    });
  }

  async getPaymentHistory(userId: string) {
    return this.prisma.payment.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
