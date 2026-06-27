# media-svc (Go)

Servicio de procesamiento de imágenes de THE RACCULT PRESS.

**Responsabilidad:** recibir uploads, validar tipo/tamaño, generar variantes
(thumbnail, web, original), subir a S3 e invalidar CloudFront. Devuelve URLs a `core-api`.

**Por qué Go:** paralelismo de procesamiento de imágenes (libvips/bimg), binario
pequeño, ideal para escalar horizontalmente bajo carga.

> **Estado: stub de Fase 0.** Go aún no está instalado en el entorno de desarrollo.
> Se implementa en Fase 1; correrá en Docker aunque Go no esté instalado localmente.

## Plan de implementación (Fase 1)

- `main.go` — servidor HTTP (chi o net/http) con endpoints `/health` y `/upload`.
- Procesamiento con `bimg` (libvips) para resize/thumbnails.
- Cliente S3 (`aws-sdk-go-v2`) + invalidación CloudFront.
- Comunicación con `core-api`: REST en MVP, preparado para gRPC.
- Dockerfile multi-stage (build con golang:alpine → runtime distroless).
