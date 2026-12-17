---
titulo: packages.yml y dependencies.yml
orden: 20
busqueda:
  - packages.yml y dependencies.yml
  - Resolver dependencias
plantilla: curso
---

## Explicación

packages.yml declara dependencias de código; dependencies.yml también permite declarar dependencias de proyectos para Mesh en entornos compatibles.

## Ejemplo [1] · Resolver dependencias

```bash
dbt deps
```

No declarar el mismo conjunto en archivos incompatibles; distinguir paquetes de proyectos.

### Resultado

Se descarga el paquete especificado en packages.yml y se actualiza package-lock.yml.

## Para recordar

No declarar el mismo conjunto en archivos incompatibles; distinguir paquetes de proyectos.
