import { Controller, Post, Get, Delete, Param, Body, UseGuards, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';
import { MediaService } from './media.service';
import { CreateMediaDto } from './dto';
import { multerConfig } from '../../config/multer.config';

@Controller('v1/cards/:cardId/media')
export class MediaController {
  constructor(private mediaService: MediaService) {}

  @Post('upload')
  @UseGuards(AuthGuard('jwt'))
  @UseInterceptors(FileInterceptor('file', multerConfig))
  async uploadFile(
    @Param('cardId') cardId: string,
    @UploadedFile() file: any,
    @Body() body: { type?: string; section?: string; title?: string },
  ) {
    return this.mediaService.uploadFile(cardId, file, body);
  }

  @Post()
  @UseGuards(AuthGuard('jwt'))
  async uploadMedia(@Param('cardId') cardId: string, @Body() dto: CreateMediaDto) {
    return this.mediaService.uploadMedia(cardId, dto);
  }

  @Get()
  async getCardMedia(@Param('cardId') cardId: string) {
    return this.mediaService.getCardMedia(cardId);
  }

  @Delete(':mediaId')
  @UseGuards(AuthGuard('jwt'))
  async deleteMedia(@Param('cardId') cardId: string, @Param('mediaId') mediaId: string) {
    return this.mediaService.deleteMedia(cardId, mediaId);
  }
}
