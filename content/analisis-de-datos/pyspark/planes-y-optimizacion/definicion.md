---
titulo: Planes y optimización
orden: 10
busqueda:
  - Planes y optimización
  - consultar plan extendido
  - planes y optimizacion
plantilla: curso
---

## Explicación

Catalyst analiza y optimiza consultas estructuradas y el plan físico indica cómo ejecutarlas. Tungsten agrupa técnicas internas de ejecución eficiente, memoria y generación de código.

## Ejemplo [1] · Consultar plan extendido

```python
orders.where("amount > 300").select("order_id").explain("extended")
```

### Resultado

Se muestran planes lógico inicial, analizado, optimizado y físico; los detalles varían.

## Para recordar

Optimiza con evidencia del plan y métricas, no únicamente por intuición.
