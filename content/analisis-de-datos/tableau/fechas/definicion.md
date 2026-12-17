---
titulo: Fechas
orden: 10
busqueda:
  - date
  - datetime
  - calendario
plantilla: curso
---

## Explicación

Las fechas permiten agrupar eventos en periodos, comparar tiempos y construir series cronológicas.

## Ejemplo [1] · Obtener mes de una línea

Crea un campo calculado con esta expresión y muéstralo por `Linea`:

```text
DATETRUNC('month',[Fecha])
```

### Resultado

Linea 1: 2025-01-01.

## Para recordar

Mes como parte de fecha mezcla años; mes como valor conserva el año.
