import { Controller, Get, Post, Param, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AnalyticsService } from './analytics.service';

@Controller('v1')
export class AnalyticsController {
  constructor(private analyticsService: AnalyticsService) {}

  @Get('cards/:cardId/analytics')
  @UseGuards(AuthGuard('jwt'))
  async getCardAnalytics(@Param('cardId') cardId: string) {
    return this.analyticsService.getCardAnalytics(cardId);
  }

  @Get('cards/:cardId/analytics/views')
  @UseGuards(AuthGuard('jwt'))
  async getCardViews(@Param('cardId') cardId: string) {
    return this.analyticsService.getCardViews(cardId);
  }

  @Get('cards/:cardId/analytics/referrers')
  @UseGuards(AuthGuard('jwt'))
  async getCardReferrers(@Param('cardId') cardId: string) {
    return this.analyticsService.getCardReferrers(cardId);
  }

  @Post('cards/:cardId/analytics/track')
  async trackView(@Param('cardId') cardId: string, @Request() req: any) {
    const userAgent = req.headers['user-agent'];
    const referrer = req.headers['referer'];
    return this.analyticsService.trackView(cardId, userAgent, referrer);
  }
}
