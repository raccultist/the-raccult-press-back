import { Module } from '@nestjs/common';
import { VerticalsController } from './verticals.controller';
import { VerticalsService } from './verticals.service';

/**
 * Registro y configuración de verticales + (futuro) sus taxonomías.
 * Otros módulos consumen `VerticalsService` para validar/scopear contenido por vertical.
 */
@Module({
  controllers: [VerticalsController],
  providers: [VerticalsService],
  exports: [VerticalsService],
})
export class VerticalsModule {}
