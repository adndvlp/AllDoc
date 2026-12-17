---
titulo: Ticket promedio y clientes únicos
orden: 30
busqueda:
  - average order value
  - distinct customers
  - ticket
plantilla: curso
---

## Explicación

Ticket divide ingresos por pedidos, no por líneas; compradores únicos cuentan clientes que cumplen el criterio.

## Ejemplo [1] · Medir compradores completados

```dax
Compradores completados = CALCULATE(DISTINCTCOUNT(Pedidos[ClienteID]), Pedidos[Estado] = "completed")
```

### Resultado

3 compradores; ticket global 157.14.

## Para recordar

Si cambia el grano a líneas, cuenta pedidos distintos.
