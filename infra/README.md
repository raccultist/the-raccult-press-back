# infra

Infraestructura como código para THE RACCULT PRESS.

```
infra/
├── terraform/   # AWS: VPC, EKS, RDS, S3, CloudFront, ECR, IAM, WAF
├── k8s/         # manifests / Helm charts por servicio
└── docker/      # Dockerfiles de producción
```

> Estado: placeholder de Fase 0. La IaC se construye en la fase de fundaciones de
> infraestructura (ver `ARCHITECTURE.md`, sección Roadmap técnico). Puede extraerse
> a su propio repo cuando crezca.
