import { IsString, IsOptional, IsUUID } from 'class-validator';

export class CreateSubscriptionDto {
  @IsUUID()
  @IsOptional()
  cardId?: string;

  @IsString()
  planId!: string;

  @IsString()
  paymentMethod!: string;
}

export class CancelSubscriptionDto {
  @IsString()
  reason?: string;
}
