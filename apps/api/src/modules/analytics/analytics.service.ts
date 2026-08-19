import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getCardAnalytics(cardId: string) {
    const card = await this.prisma.card.findUnique({
      where: { id: cardId },
      include: {
        analytics: true,
        guests: true,
        wishes: true,
        gifts: true,
      },
    });

    if (!card) {
      throw new Error('Card not found');
    }

    const totalViews = card.viewCount || 0;
    const totalLikes = card.likeCount || 0;
    const totalGuests = card.guests.length;
    const totalWishes = card.wishes.length;
    const totalGifts = card.gifts.length;

    // Calculate RSVP rate
    const attendingGuests = card.guests.filter(g => g.rsvpStatus === 'attending').length;
    const rsvpRate = totalGuests > 0 ? Math.round((attendingGuests / totalGuests) * 100) : 0;

    return {
      views: totalViews,
      likes: totalLikes,
      guests: totalGuests,
      wishes: totalWishes,
      gifts: totalGifts,
      rsvpRate,
      googleAnalyticsId: card.analytics?.googleAnalyticsId,
      facebookPixelId: card.analytics?.facebookPixelId,
    };
  }

  async getCardViews(cardId: string) {
    const card = await this.prisma.card.findUnique({
      where: { id: cardId },
    });

    if (!card) {
      throw new Error('Card not found');
    }

    // Mock data - in production, track actual views over time
    const viewsOverTime = [
      { date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], views: 120 },
      { date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], views: 145 },
      { date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], views: 180 },
      { date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], views: 165 },
      { date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], views: 210 },
      { date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], views: 195 },
      { date: new Date().toISOString().split('T')[0], views: 235 },
    ];

    return viewsOverTime;
  }

  async getCardReferrers(cardId: string) {
    // Mock data - in production, track actual referrers
    const topReferrers = [
      { source: 'Facebook', count: 450 },
      { source: 'Direct', count: 320 },
      { source: 'Zalo', count: 280 },
      { source: 'Google', count: 200 },
    ];

    return topReferrers;
  }

  async trackView(cardId: string, userAgent?: string, referrer?: string) {
    // Increment view count
    await this.prisma.card.update({
      where: { id: cardId },
      data: {
        viewCount: {
          increment: 1,
        },
      },
    });

    // In production, store detailed view analytics in a separate table
    return { success: true };
  }
}
