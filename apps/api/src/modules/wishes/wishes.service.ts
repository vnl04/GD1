import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class WishesService {
  constructor(private prisma: PrismaService) {}

  async addWish(cardId: string, data: any) {
    return this.prisma.wish.create({
      data: {
        cardId,
        authorId: data.authorId || null,
        guestName: data.guestName || data.name || 'Ẩn danh',
        guestEmail: data.guestEmail || data.email || null,
        content: data.content || data.message || '',
        status: 'pending',
      },
    });
  }

  async getCardWishes(cardId: string, status?: string) {
    const where: any = {
      cardId,
      hidden: false,
    };

    if (status === 'approved') {
      where.status = 'approved';
    } else if (status === 'pending') {
      where.status = 'pending';
    }

    return this.prisma.wish.findMany({
      where,
      orderBy: [{ pinned: 'desc' }, { createdAt: 'desc' }],
    });
  }

  async getWish(wishId: string) {
    const wish = await this.prisma.wish.findUnique({ where: { id: wishId } });
    if (!wish) throw new NotFoundException('Wish not found');
    return wish;
  }

  async approveWish(wishId: string) {
    return this.prisma.wish.update({
      where: { id: wishId },
      data: { status: 'approved' },
    });
  }

  async hideWish(wishId: string) {
    return this.prisma.wish.update({
      where: { id: wishId },
      data: { hidden: true },
    });
  }

  async rejectWish(wishId: string) {
    return this.prisma.wish.update({
      where: { id: wishId },
      data: { status: 'rejected', hidden: true },
    });
  }
}
