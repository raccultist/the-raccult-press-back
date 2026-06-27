# ADR 0001 — Stack y arquitectura base

- **Fecha:** 2026-06-14
- **Estado:** Aceptado

## Contexto

THE RACCULT PRESS es una plataforma cultural multi-vertical (Tatuaje, luego Música/
vinilos, Juegos de mesa, Art toys). Objetivos: entregar un MVP de la vertical Tatuaje
como inversión inicial, y servir de vehículo de aprendizaje cloud-native (Docker, k8s,
API gateway, service discovery) bajo buenas prácticas de seguridad.

## Decisión

- **Frontend:** Next.js (App Router) + TypeScript + Tailwind. Repo separado.
- **Backend:** monolito modular en NestJS (`core-api`) + servicio satélite en Go
  (`media-svc`) para procesamiento de imágenes. Repo separado.
- **CMS:** propio (módulo `editorial`), no Strapi/Payload.
- **DB:** PostgreSQL, schema-per-módulo.
- **Multi-vertical:** `vertical` como entidad de primera clase desde Fase 1; taxonomía
  como datos (seed), no código.
- **Infra:** AWS (EKS), Terraform, Kong/Traefik in-cluster, observabilidad Prometheus/Grafana/Loki.

## Consecuencias

- MVP rápido sin renunciar a aprender la infra cloud-native (todo se conteneriza y
  despliega en EKS igual).
- Las costuras de migración a microservicios quedan documentadas (ver `ARCHITECTURE.md`, §8).
- Go no está instalado localmente; `media-svc` arranca como stub y correrá en Docker.
