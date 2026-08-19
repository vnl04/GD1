import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class MediaService {
  constructor(private prisma: PrismaService) {}

  async uploadFile(cardId: string, file: any, body: { type?: string; section?: string; title?: string }) {
    // In production, upload to cloud storage (S3, Cloudinary, etc.)
    // For now, return the file info as if uploaded
    const mediaUrl = `/uploads/${file.filename}`;
    
    return this.prisma.media.create({
      data: {
        cardId,
        type: body.type || this.detectFileType(file.mimetype),
        url: mediaUrl,
        title: body.title,
        section: body.section,
        order: await this.getNextOrder(cardId),
      },
    });
  }

  async uploadMedia(cardId: string, data: any) {
    return this.prisma.media.create({
      data: {
        cardId,
        ...data,
      },
    });
  }

  async getCardMedia(cardId: string) {
    return this.prisma.media.findMany({
      where: { cardId },
      orderBy: { order: 'asc' },
    });
  }

  async deleteMedia(cardId: string, mediaId: string) {
    // Verify media belongs to card
    const media = await this.prisma.media.findFirst({
      where: { id: mediaId, cardId },
    });

    if (!media) {
      throw new BadRequestException('Media not found');
    }

    // In production, delete from cloud storage
    await this.prisma.media.delete({
      where: { id: mediaId },
    });

    return { success: true };
  }

  private detectFileType(mimetype: string): string {
    if (mimetype.startsWith('image/')) return 'image';
    if (mimetype.startsWith('video/')) return 'video';
    if (mimetype.startsWith('audio/')) return 'music';
    return 'image';
  }

  private async getNextOrder(cardId: string): Promise<number> {
    const lastMedia = await this.prisma.media.findFirst({
      where: { cardId },
      orderBy: { order: 'desc' },
    });
    return (lastMedia?.order || 0) + 1;
  }
}
