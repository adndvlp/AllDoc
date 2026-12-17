---
titulo: Declarative Automation Bundles
orden: 30
busqueda:
  - bundles
  - databricks.yml
  - asset bundles
  - deploy
  - YAML
plantilla: curso
---

## Explicación

Los bundles (antes Asset Bundles) definen recursos Databricks y código con configuración YAML versionada. Permiten validar, desplegar y ejecutar por target.

## Ejemplo [1] · Validar y desplegar un bundle de desarrollo

```bash
databricks bundle validate -t dev
databricks bundle deploy -t dev
```

### Resultado

La validación comprueba configuración; el despliegue crea o actualiza recursos declarados.

## Para recordar

Valida y usa un target no productivo para practicar.

## Nota

Ejecuta en un proyecto inicializado con `databricks bundle init`, target dev y permisos; revisa recursos antes de desplegar.
