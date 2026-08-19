import { Module } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';
import { PaymentWebhookHandler } from './payments.webhook';
import { EmailService } from '../../services/email.service';
import { PaymentGatewayService } from '../../services/payment-gateway.service';
import { PrismaModule } from '../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [PaymentsController],
  providers: [PaymentsService, PaymentWebhookHandler, EmailService, PaymentGatewayService],
  exports: [PaymentsService],
})
export class PaymentsModule {}
