---
titulo: DIVIDE
orden: 70
busqueda:
  - divide
  - ratio
  - cero
plantilla: curso
---

## Explicación

Divide dos expresiones y admite una salida alternativa si el divisor es cero.

## Ejemplo [1] · Ticket completado

```dax
Ticket := DIVIDE([Ventas], CALCULATE([Pedidos], tSales[status] = "completed"))
```

Usa BLANK para un ratio no definido si no se necesita otro valor. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

200 sin otros filtros.

## Para recordar

Usa BLANK para un ratio no definido si no se necesita otro valor.
