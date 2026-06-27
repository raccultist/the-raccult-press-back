import { Injectable } from '@nestjs/common';

export type VerticalStatus = 'active' | 'coming-soon';

export interface Vertical {
  slug: string;
  name: string;
  status: VerticalStatus;
}

/**
 * Seed inicial de verticales. Las fases de contenido (CLAUDE.md) se reflejan aquí:
 * Fase 1 = tattoo (activo); el resto se incorpora después cambiando solo el estado.
 *
 * En Fase 1 esto migrará a tabla `vertical` en Postgres (seed data), pero la forma
 * del modelo no cambia: el dominio habla de `vertical`, nunca asume "tatuaje".
 */
const VERTICALS: Vertical[] = [
  { slug: 'tattoo', name: 'Tatuaje', status: 'active' },
  { slug: 'music', name: 'Música y vinilos', status: 'coming-soon' },
  { slug: 'board-games', name: 'Juegos de mesa', status: 'coming-soon' },
  { slug: 'art-toys', name: 'Art toys', status: 'coming-soon' },
];

@Injectable()
export class VerticalsService {
  findAll(): Vertical[] {
    return VERTICALS;
  }

  findActive(): Vertical[] {
    return VERTICALS.filter((v) => v.status === 'active');
  }

  findBySlug(slug: string): Vertical | undefined {
    return VERTICALS.find((v) => v.slug === slug);
  }
}
