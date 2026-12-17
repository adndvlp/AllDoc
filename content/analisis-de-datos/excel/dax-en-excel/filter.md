---
titulo: FILTER
orden: 90
busqueda:
  - filter table
  - condiciones DAX
plantilla: curso
---

## Explicación

Devuelve una tabla cuyas filas cumplen una condición.

## Ejemplo [1] · Sumar completados grandes

```dax
VentasGrandes := SUMX(FILTER(tSales, tSales[status] = "completed" && tSales[amount] >= 300), tSales[amount])
```

FILTER recibe tabla y expresión lógica por fila. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

600\.

## Para recordar

FILTER recibe tabla y expresión lógica por fila.
