import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthController } from './health.controller';
import { IdentityModule } from './modules/identity/identity.module';
import { VerticalsModule } from './modules/verticals/verticals.module';
import { ProfilesModule } from './modules/profiles/profiles.module';
import { EditorialModule } from './modules/editorial/editorial.module';

/**
 * Monolito modular. Cada feature module es autónomo y no importa código interno
 * de otro (solo se comunican vía interfaces/servicios exportados). Esto mantiene
 * las costuras limpias para extraer microservicios más adelante.
 */
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    IdentityModule,
    VerticalsModule,
    ProfilesModule,
    EditorialModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
