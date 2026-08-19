import { Controller, Post, Get, Patch, Param, Body, UseGuards, Query } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { WishesService } from './wishes.service';

@Controller('v1/cards/:cardId/wishes')
export class WishesController {
  constructor(private wishesService: WishesService) {}

  @Post()
  async addWish(@Param('cardId') cardId: string, @Body() dto: any) {
    return this.wishesService.addWish(cardId, dto);
  }

  @Get()
  async getCardWishes(@Param('cardId') cardId: string, @Query('status') status?: string) {
    return this.wishesService.getCardWishes(cardId, status);
  }
}

@Controller('v1/wishes')
export class WishModerationController {
  constructor(private wishesService: WishesService) {}

  @Get(':wishId')
  @UseGuards(AuthGuard('jwt'))
  async getWish(@Param('wishId') wishId: string) {
    return this.wishesService.getWish(wishId);
  }

  @Patch(':wishId/approve')
  @UseGuards(AuthGuard('jwt'))
  async approveWish(@Param('wishId') wishId: string) {
    return this.wishesService.approveWish(wishId);
  }

  @Patch(':wishId/hide')
  @UseGuards(AuthGuard('jwt'))
  async hideWish(@Param('wishId') wishId: string) {
    return this.wishesService.hideWish(wishId);
  }

  @Patch(':wishId/reject')
  @UseGuards(AuthGuard('jwt'))
  async rejectWish(@Param('wishId') wishId: string) {
    return this.wishesService.rejectWish(wishId);
  }
}
