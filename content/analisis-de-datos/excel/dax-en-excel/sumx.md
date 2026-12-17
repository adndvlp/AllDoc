---
titulo: SUMX
orden: 40
busqueda:
  - iterador
  - SUMX
plantilla: curso
---

## Explicación

Itera filas de una tabla, evalúa una expresión por fila y suma sus resultados.

## Ejemplo [1] · Sumar importes calculados

```dax
ImporteCalculado := SUMX(tSales, tSales[quantity] * tSales[unit_price])
```

SUMX calcula primero el producto por fila. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

2100\.

## Para recordar

SUMX calcula primero el producto por fila.
