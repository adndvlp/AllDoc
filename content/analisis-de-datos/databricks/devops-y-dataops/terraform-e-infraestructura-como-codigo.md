---
titulo: Terraform e infraestructura como código
orden: 50
busqueda:
  - Terraform
  - IaC
  - state
  - provider
  - plan
plantilla: curso
---

## Explicación

Terraform declara recursos y conserva estado para reconciliar infraestructura. Se usa para configurar recursos cloud y Databricks con providers compatibles.

## Ejemplo [1] · Inspeccionar cambios de infraestructura

```bash
terraform init
terraform plan
```

### Resultado

Plan de recursos por crear, modificar o eliminar; todavía no aplica cambios.

## Para recordar

Revisa el plan antes de aplicar; protege el estado.

## Nota

Requiere proyecto Terraform configurado, provider Databricks y credenciales autorizadas.
