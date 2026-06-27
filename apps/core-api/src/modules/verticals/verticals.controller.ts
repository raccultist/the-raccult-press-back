import { Controller, Get, NotFoundException, Param, Query } from '@nestjs/common';
import { VerticalsService } from './verticals.service';

@Controller('verticals')
export class VerticalsController {
  constructor(private readonly verticals: VerticalsService) {}

  /** GET /api/verticals  ó  /api/verticals?status=active */
  @Get()
  findAll(@Query('status') status?: string) {
    return status === 'active' ? this.verticals.findActive() : this.verticals.findAll();
  }

  /** GET /api/verticals/:slug */
  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    const vertical = this.verticals.findBySlug(slug);
    if (!vertical) {
      throw new NotFoundException(`La vertical '${slug}' no existe`);
    }
    return vertical;
  }
}
