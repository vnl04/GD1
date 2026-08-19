import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class DomainsService {
  constructor(private prisma: PrismaService) {}

  async setCustomDomain(userId: string, cardId: string, domain: string) {
    // Verify user owns the card
    const card = await this.prisma.card.findFirst({
      where: { id: cardId, userId },
    });

    if (!card) {
      throw new BadRequestException('Card not found or access denied');
    }

    // Check if domain is already taken
    const existing = await this.prisma.card.findUnique({
      where: { customDomain: domain },
    });

    if (existing && existing.id !== cardId) {
      throw new BadRequestException('Domain is already in use');
    }

    // Update card with custom domain
    const updatedCard = await this.prisma.card.update({
      where: { id: cardId },
      data: { customDomain: domain },
    });

    // Update or create analytics record
    await this.prisma.analytics.upsert({
      where: { cardId },
      update: { customDomain: domain },
      create: { cardId, customDomain: domain },
    });

    return {
      domain,
      status: 'pending',
      dnsRecords: [
        { type: 'CNAME', name: 'www', value: 'weddingcard.vn' },
        { type: 'CNAME', name: '@', value: 'weddingcard.vn' },
      ],
    };
  }

  async getDomainStatus(userId: string, cardId: string) {
    const card = await this.prisma.card.findFirst({
      where: { id: cardId, userId },
      include: { analytics: true },
    });

    if (!card) {
      throw new BadRequestException('Card not found or access denied');
    }

    if (!card.customDomain) {
      return { domain: null, status: 'none' };
    }

    // Mock verification - in production, check actual DNS
    const isVerified = await this.checkDnsVerification(card.customDomain);

    return {
      domain: card.customDomain,
      status: isVerified ? 'active' : 'pending',
      dnsRecords: [
        { type: 'CNAME', name: 'www', value: 'weddingcard.vn' },
        { type: 'CNAME', name: '@', value: 'weddingcard.vn' },
      ],
    };
  }

  async verifyDomain(userId: string, cardId: string) {
    const card = await this.prisma.card.findFirst({
      where: { id: cardId, userId },
    });

    if (!card || !card.customDomain) {
      throw new BadRequestException('Card not found or no custom domain set');
    }

    // Mock verification - in production, check actual DNS
    const isVerified = await this.checkDnsVerification(card.customDomain);

    if (isVerified) {
      // Update analytics record
      await this.prisma.analytics.update({
        where: { cardId },
        data: { customDomain: card.customDomain },
      });
    }

    return {
      domain: card.customDomain,
      status: isVerified ? 'active' : 'pending',
    };
  }

  async removeDomain(userId: string, cardId: string) {
    const card = await this.prisma.card.findFirst({
      where: { id: cardId, userId },
    });

    if (!card) {
      throw new BadRequestException('Card not found or access denied');
    }

    // Remove custom domain from card
    await this.prisma.card.update({
      where: { id: cardId },
      data: { customDomain: null },
    });

    // Update analytics record
    await this.prisma.analytics.update({
      where: { cardId },
      data: { customDomain: null },
    });

    return { success: true };
  }

  private async checkDnsVerification(domain: string): Promise<boolean> {
    // Mock DNS verification - in production, use actual DNS lookup
    // For now, return false to require manual verification
    return false;
  }
}
