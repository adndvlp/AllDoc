---
titulo: Iteradores DAX
orden: 10
busqueda:
  - SUMX
  - AVERAGEX
  - iteradores
plantilla: curso
---

## Explicación

Las funciones terminadas en X evalúan una expresión por cada fila de una tabla y agregan los resultados.

## Ejemplo [1] · Calcular importe sin columna auxiliar

```dax
Importe = SUMX(Pedidos, Pedidos[Cantidad] * Pedidos[Precio])
```

### Resultado

1150 sin filtros.

## Para recordar

SUM suma una columna; SUMX calcula una expresión por fila.
