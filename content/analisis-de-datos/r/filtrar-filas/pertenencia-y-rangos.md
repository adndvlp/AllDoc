---
titulo: Pertenencia y rangos
orden: 30
busqueda:
  - IN
  - BETWEEN
  - "%in%"
  - rango
plantilla: curso
---

## Explicación

`%in%` comprueba pertenencia; `between()` incluye ambos límites.

## Ejemplo [1] · Seleccionar pedidos de dos clientes en un rango

```r probar
pedidos |> filter(cliente_id %in% c(1, 2), between(monto, 100, 200)) |> pull(id)
```

Combina una lista de clientes y un intervalo.

### Resultado

`c(101, 102, 106)`.

## Para recordar

`between(x, a, b)` incluye a y b.
