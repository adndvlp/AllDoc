---
titulo: dbt_project.yml
orden: 40
busqueda:
  - dbt_project.yml
  - Materializar marts como tablas
plantilla: curso
---

## Explicación

Declara el nombre, perfil, rutas y configuración por defecto de los recursos.

## Ejemplo [1] · Materializar marts como tablas

```yaml
models:
  tienda_dbt:
    marts:
      +materialized: table
```

El nombre bajo models debe coincidir con name.

### Resultado

Los modelos de models/marts usan table salvo una configuración más específica.

## Para recordar

El nombre bajo models debe coincidir con name.
