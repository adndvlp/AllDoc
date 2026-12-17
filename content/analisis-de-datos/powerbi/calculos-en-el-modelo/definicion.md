---
titulo: Cálculos en el modelo
orden: 10
busqueda:
  - DAX
  - medidas
  - calculated columns
  - calculated tables
plantilla: curso
---

## Explicación

DAX permite crear medidas, columnas y tablas calculadas. El tipo de cálculo determina cuándo se evalúa y qué devuelve.

## Ejemplo [1] · Crear una medida

```dax
Pedidos total = COUNTROWS(Pedidos)
```

### Resultado

Tarjeta con 8; con filtro Mexico, 6.

## Para recordar

Medida dinámica; columna por fila; tabla como conjunto de filas.
