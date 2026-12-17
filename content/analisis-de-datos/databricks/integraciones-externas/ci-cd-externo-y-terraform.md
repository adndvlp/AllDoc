---
titulo: CI/CD externo y Terraform
orden: 60
busqueda:
  - GitHub Actions
  - Azure DevOps
  - Jenkins
  - Terraform
  - CI/CD
plantilla: curso
---

## Explicación

GitHub Actions, Azure DevOps y Jenkins pueden ejecutar validaciones, bundles y Terraform. Las credenciales deben gestionarse mediante identidades y secretos autorizados.

## Ejemplo [1] · Definir etapas de entrega

1. Configura una etapa que ejecute pruebas y bundle validate.
2. Exige aprobación para el target de producción.
3. Despliega con identidad de servicio limitada.

### Resultado

Solo una versión aprobada se despliega a producción.

## Para recordar

Separa permisos de validación de permisos de despliegue.
