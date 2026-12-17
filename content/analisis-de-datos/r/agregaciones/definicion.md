---
titulo: Agregaciones
orden: 10
busqueda:
  - sum
  - mean
  - count
  - agregación
plantilla: curso
---

## Explicación

Una agregación reduce varios valores a un resultado, como suma, promedio o conteo.

## Ejemplo [1] · Sumar importes

```r probar
sum(pedidos$monto)
```

Incluye los seis pedidos, también el cancelado.

### Resultado

`900`.

## Para recordar

Distingue número de filas de número de valores presentes.
