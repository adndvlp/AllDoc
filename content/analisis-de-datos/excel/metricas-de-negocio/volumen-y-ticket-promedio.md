---
titulo: Volumen y ticket promedio
orden: 20
busqueda:
  - average order value
  - AOV
  - pedidos
plantilla: curso
---

## Explicación

El volumen cuenta eventos; el ticket divide ingresos entre pedidos válidos.

## Ejemplo [1] · Ticket completado

```excel probar
=SUMIF(tSales[status],"completed",tSales[amount])/COUNTIF(tSales[status],"completed")
```

El denominador es el número de pedidos, no de líneas si existen varios productos por pedido.

### Resultado

200\.

## Para recordar

El denominador es el número de pedidos, no de líneas si existen varios productos por pedido.
