---
titulo: Optimizar modelo y filtros
orden: 30
busqueda:
  - cardinality
  - extract
  - filter performance
plantilla: curso
---

## Explicación

Granularidad adecuada, menos campos necesarios y filtros selectivos reducen carga potencial; el beneficio depende de la fuente.

## Ejemplo [1] · Comparar alternativas

1. Duplica workbook, oculta campos no necesarios, reduce marcas o usa extract
2. mide ambos con Performance Recorder.

### Resultado

Obtienes tiempos comparables; conserva la alternativa que mantenga resultados y mejore tiempos medidos.

## Para recordar

No declares cardinalidad falsa para acelerar.
