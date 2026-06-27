# contracts — el "borde"

DTOs, esquemas OpenAPI y definiciones `.proto` compartidos entre servicios.

Este paquete es la frontera explícita entre módulos/servicios: los consumidores
dependen del **contrato**, no de la implementación. Cuando un módulo de `core-api`
se extraiga a microservicio, solo cambia la implementación detrás del contrato
(de llamada in-process a HTTP/gRPC) — los consumidores no se enteran.

> Estado: placeholder de Fase 0. Se llena al definir las primeras APIs en Fase 1.
