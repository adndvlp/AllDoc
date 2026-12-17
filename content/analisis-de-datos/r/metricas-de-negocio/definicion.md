---
titulo: Métricas de negocio
orden: 10
busqueda:
  - KPI
  - ventas
  - ticket promedio
  - métrica
plantilla: curso
---

## Explicación

Un KPI mide un objetivo de negocio mediante una definición explícita de numerador, denominador, unidad y periodo.

## Ejemplo [1] · Calcular ingresos y ticket promedio

```r probar
pedidos |> filter(estado == "completado") |> summarise(ingresos = sum(monto), pedidos = n(), ticket = mean(monto))
```

Los cancelados no participan.

### Resultado

Ingresos 750, pedidos 5, ticket 150.

## Para recordar

Fija la granularidad antes de agregar.
