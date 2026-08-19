import { Controller, Post, Get, Param, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { SubscriptionsService } from './subscriptions.service';
import { PaymentsService } from '../payments/payments.service';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateSubscriptionDto } from './dto';

@Controller('v1')
export class SubscriptionsController {
  constructor(
    private subscriptionsService: SubscriptionsService,
    private paymentsService: PaymentsService,
    private prisma: PrismaService,
  ) {}

  @Post('subscriptions')
  @UseGuards(AuthGuard('jwt'))
  async createSubscription(@Request() req: any, @Body() dto: CreateSubscriptionDto) {
    // If no cardId provided, create a dummy card first
    let cardId = dto.cardId;
    if (!cardId) {
      const dummyCard = await this.prisma.card.create({
        data: {
          userId: req.user.id,
          name: 'Subscription Card',
          published: false,
        },
      });
      cardId = dummyCard.id;
    }

    // Map plan IDs to database plan IDs
    const planIdMap: Record<string, string> = {
      'plan-basic': 'plan-basic',
      'plan-premium': 'plan-premium',
      'basic': 'plan-basic',
      'premium': 'plan-premium',
    };
    const dbPlanId = planIdMap[dto.planId] || dto.planId;

    // Create payment first
    const paymentResult = await this.paymentsService.initializePayment(req.user.id, {
      amount: dbPlanId === 'plan-basic' ? 199000 : dbPlanId === 'plan-premium' ? 399000 : 199000,
      provider: dto.paymentMethod,
      cardId,
      planId: dbPlanId,
      returnUrl: `${process.env.APP_URL || 'http://localhost:3000'}/subscription/success`,
    });

    // Create subscription (will be activated after payment confirmation)
    await this.subscriptionsService.createSubscription(req.user.id, cardId, dbPlanId, paymentResult.paymentId);

    return paymentResult;
  }

  @Get('plans')
  async getAllPlans() {
    return this.subscriptionsService.getAllPlans();
  }

  @Get('cards/:cardId/subscription')
  async getCardSubscription(@Param('cardId') cardId: string) {
    return this.subscriptionsService.getCardSubscription(cardId);
  }
}
