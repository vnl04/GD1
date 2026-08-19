import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CardsService } from './cards.service';
import { CreateCardDto, UpdateCardDto } from './dto';

@Controller('v1/cards')
export class CardsController {
  constructor(private cardsService: CardsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  async createCard(@Request() req: any, @Body() dto: CreateCardDto) {
    return this.cardsService.createCard(req.user.id, dto.templateId, dto);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  async getMyCards(@Request() req: any) {
    return this.cardsService.getMyCards(req.user.id);
  }

  // IMPORTANT: slug route must come before :id to avoid conflict
  @Get('slug/:slug')
  async getCardBySlug(@Param('slug') slug: string) {
    return this.cardsService.getCardBySlug(slug);
  }

  @Get(':id')
  async getCard(@Param('id') id: string) {
    return this.cardsService.getCard(id);
  }

  @Get(':id/stats')
  @UseGuards(AuthGuard('jwt'))
  async getCardStats(@Param('id') id: string) {
    return this.cardsService.getCardStats(id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard('jwt'))
  async updateCard(@Param('id') id: string, @Body() dto: UpdateCardDto) {
    return this.cardsService.updateCard(id, dto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  async deleteCard(@Param('id') id: string) {
    return this.cardsService.deleteCard(id);
  }

  @Post(':id/publish')
  @UseGuards(AuthGuard('jwt'))
  async publishCard(@Param('id') id: string) {
    return this.cardsService.publishCard(id);
  }
}
