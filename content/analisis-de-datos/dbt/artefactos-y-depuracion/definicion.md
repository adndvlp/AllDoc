---
titulo: Artefactos y depuración
orden: 10
busqueda:
  - Artefactos y depuración
  - Inspeccionar archivos de una ejecución
plantilla: curso
---

## Explicación

Los artefactos JSON contienen metadatos y resultados de dbt; los logs y SQL compilados ayudan a diagnosticar errores.

## Ejemplo [1] · Inspeccionar archivos de una ejecución

```bash
dbt build
ls target
```

Consultar la versión de esquema antes de automatizar el consumo.

### Resultado

manifest.json y run_results.json, además de directorios compiled/run cuando corresponda.

## Para recordar

Consultar la versión de esquema antes de automatizar el consumo.
