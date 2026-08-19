import { Controller, Post, Get, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { DomainsService } from './domains.service';

@Controller('v1')
export class DomainsController {
  constructor(private domainsService: DomainsService) {}

  @Post('cards/:cardId/domain')
  @UseGuards(AuthGuard('jwt'))
  async setCustomDomain(
    @Param('cardId') cardId: string,
    @Body() dto: { domain: string },
    @Request() req: any,
  ) {
    return this.domainsService.setCustomDomain(req.user.id, cardId, dto.domain);
  }

  @Get('cards/:cardId/domain')
  @UseGuards(AuthGuard('jwt'))
  async getDomainStatus(@Param('cardId') cardId: string, @Request() req: any) {
    return this.domainsService.getDomainStatus(req.user.id, cardId);
  }

  @Post('cards/:cardId/domain/verify')
  @UseGuards(AuthGuard('jwt'))
  async verifyDomain(@Param('cardId') cardId: string, @Request() req: any) {
    return this.domainsService.verifyDomain(req.user.id, cardId);
  }

  @Delete('cards/:cardId/domain')
  @UseGuards(AuthGuard('jwt'))
  async removeDomain(@Param('cardId') cardId: string, @Request() req: any) {
    return this.domainsService.removeDomain(req.user.id, cardId);
  }
}
