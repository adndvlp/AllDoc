---
titulo: Estado y ejecución selectiva
orden: 10
busqueda:
  - Estado y ejecución selectiva
  - Conservar un estado inicial
plantilla: curso
---

## Explicación

La selección por estado compara el proyecto actual con artefactos de una ejecución anterior; defer permite resolver referencias contra otro entorno.

## Ejemplo [1] · Conservar un estado inicial

```bash
dbt build
mkdir -p state
cp target/manifest.json state/manifest.json
```

Guardar el estado fuera de target para evitar sobrescribirlo.

### Resultado

state/manifest.json conserva la definición base para comparaciones posteriores.

## Para recordar

Guardar el estado fuera de target para evitar sobrescribirlo.
