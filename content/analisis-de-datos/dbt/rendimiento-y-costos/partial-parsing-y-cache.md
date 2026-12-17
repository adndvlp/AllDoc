---
titulo: Partial parsing y caché
orden: 50
busqueda:
  - Partial parsing y caché
  - Forzar un parse completo
plantilla: curso
---

## Explicación

dbt puede reutilizar información de análisis de ejecuciones anteriores para reducir tiempo de parse.

## Ejemplo [1] · Forzar un parse completo

```bash
dbt --no-partial-parse parse
```

No es caché de resultados SQL; invalidar si hay metadatos obsoletos.

### Resultado

Se reconstruye la representación del proyecto sin reutilizar el parse parcial previo.

## Para recordar

No es caché de resultados SQL; invalidar si hay metadatos obsoletos.
