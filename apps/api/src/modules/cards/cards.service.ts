import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class CardsService {
  constructor(private prisma: PrismaService) {}

  async createCard(userId: string, templateId: string, data: any) {
    return this.prisma.card.create({
      data: {
        userId,
        templateId,
        name: data.name || data.title || 'Untitled Card',
        content: {},
        ...data,
      },
    });
  }

  async getMyCards(userId: string) {
    return this.prisma.card.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getCard(id: string) {
    return this.prisma.card.findUnique({
      where: { id },
      include: {
        media: true,
        guests: true,
        wishes: { where: { status: 'approved' } },
        template: true,
      },
    });
  }

  async getCardBySlug(slug: string) {
    const card = await this.prisma.card.findFirst({
      where: { slug },
      include: {
        media: true,
        wishes: { where: { status: 'approved', hidden: false } },
        template: true,
      },
    });

    if (!card) {
      throw new NotFoundException('Card not found');
    }

    return card;
  }

  async updateCard(id: string, data: any) {
    // Handle date conversion
    const updateData = { ...data }
    if (data.weddingDate) {
      updateData.weddingDate = new Date(data.weddingDate)
    }
    
    return this.prisma.card.update({
      where: { id },
      data: updateData,
    });
  }

  async deleteCard(id: string) {
    return this.prisma.card.delete({
      where: { id },
    });
  }

  async publishCard(id: string) {
    return this.prisma.card.update({
      where: { id },
      data: {
        published: true,
        publishedAt: new Date(),
      },
    });
  }

  async getCardStats(id: string) {
    const [guestCount, rsvpAttending, wishCount, giftTotal] = await Promise.all([
      this.prisma.guest.count({ where: { cardId: id } }),
      this.prisma.guest.count({ where: { cardId: id, rsvpStatus: 'attending' } }),
      this.prisma.wish.count({ where: { cardId: id, status: 'approved' } }),
      this.prisma.gift.aggregate({
        where: { cardId: id, status: 'confirmed' },
        _sum: { amount: true },
      }),
    ]);

    return {
      totalGuests: guestCount,
      attending: rsvpAttending,
      totalWishes: wishCount,
      totalGiftAmount: giftTotal._sum.amount || 0,
    };
  }
}
