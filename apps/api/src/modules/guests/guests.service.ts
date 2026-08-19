import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

function generateToken(): string {
  return require('crypto').randomBytes(24).toString('hex');
}

@Injectable()
export class GuestsService {
  constructor(private prisma: PrismaService) {}

  async addGuest(cardId: string, userId: string, data: any) {
    return this.prisma.guest.create({
      data: {
        cardId,
        userId,
        inviteToken: generateToken(),
        name: data.name,
        email: data.email || null,
        phone: data.phone || null,
      },
    });
  }

  async getCardGuests(cardId: string) {
    return this.prisma.guest.findMany({
      where: { cardId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async bulkImportGuests(cardId: string, userId: string, guests: any[]) {
    const created = await Promise.all(
      guests.map((guest: any) =>
        this.prisma.guest.create({
          data: {
            cardId,
            userId,
            inviteToken: generateToken(),
            name: guest.name,
            email: guest.email || null,
            phone: guest.phone || null,
          },
        })
      )
    );
    return { imported: created.length, guests: created };
  }

  async trackGuestView(guestId: string) {
    return this.prisma.guest.update({
      where: { id: guestId },
      data: { viewedAt: new Date() },
    });
  }

  async submitRsvp(guestId: string, status: string, guestCount: number) {
    return this.prisma.guest.update({
      where: { id: guestId },
      data: {
        rsvpStatus: status,
        rsvpCount: guestCount || 1,
        rsvpAt: new Date(),
      },
    });
  }
}
