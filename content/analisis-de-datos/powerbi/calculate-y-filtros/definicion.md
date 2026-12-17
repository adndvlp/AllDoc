---
titulo: CALCULATE y filtros
orden: 10
busqueda:
  - calculate
  - calculatetable
  - dax filtros
plantilla: curso
---

## Explicación

CALCULATE evalúa una expresión en un contexto de filtro modificado. CALCULATETABLE hace lo mismo para una expresión que devuelve una tabla.

## Ejemplo [1] · Calcular solo ventas completadas

```dax
Ventas = CALCULATE([Importe], Pedidos[Estado] = "completed")
```

### Resultado

1100, frente a importe 1150.

## Para recordar

Expresión primero, condiciones después.
