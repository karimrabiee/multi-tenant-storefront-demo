# Storefront architecture

This repository is a static frontend proof of concept. The application resolves a configured tenant from the exact hostname and uses that tenant's configuration for branding and sample content. The Terraform is an illustrative AWS ALB skeleton only; it does not provision an application, certificate, VPC, or customer infrastructure.

```mermaid
flowchart LR
  visitor[Visitor] --> dns[DNS]
  dns --> alb[ALB host rules]
  alb --> shared[Shared target group]
  shared --> app[React storefront app]
  app --> tenant[Tenant configuration]
```

Tenant resolution is a presentation choice, not an authorization boundary. Production customer data requires server-side tenant checks and isolation.
