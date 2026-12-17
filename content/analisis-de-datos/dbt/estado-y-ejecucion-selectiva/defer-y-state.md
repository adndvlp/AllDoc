---
titulo: --defer y --state
orden: 30
busqueda:
  - --defer y --state
  - Construir únicamente cambios y sus descendientes
plantilla: curso
---

## Explicación

Defer permite usar relaciones del manifest de estado para refs no seleccionados cuando corresponde.

## Ejemplo [1] · Construir únicamente cambios y sus descendientes

```bash
dbt build --select state:modified+ --defer --state state
```

No apunta automáticamente todos los modelos a producción; requiere permisos y relaciones disponibles.

### Resultado

Los refs no seleccionados pueden resolverse a relaciones del estado; en laboratorio apunta al mismo entorno si el manifest proviene de dev.

## Para recordar

No apunta automáticamente todos los modelos a producción; requiere permisos y relaciones disponibles.

## Nota

Para Slim CI real, conservar un manifest de producción y un target CI separado. --favor-state prioriza el estado para referencias elegibles.
