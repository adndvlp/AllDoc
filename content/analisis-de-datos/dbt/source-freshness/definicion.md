---
titulo: Source freshness
orden: 10
busqueda:
  - Source freshness
  - Evaluar fuentes
plantilla: curso
---

## Explicación

Freshness mide el tiempo desde la última actualización registrada en una fuente.

## Ejemplo [1] · Evaluar fuentes

```bash
dbt source freshness
```

Mide oportunidad de datos, no validez de su contenido.

### Resultado

Se evaluarán fuentes con freshness configurado; se genera sources.json.

## Para recordar

Mide oportunidad de datos, no validez de su contenido.
