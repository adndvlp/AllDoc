---
titulo: Cardinalidad y claves múltiples
orden: 40
busqueda:
  - cardinalidad
  - duplicación
  - many-to-many
  - join_by
plantilla: curso
---

## Explicación

Las relaciones 1:1, 1:N y N:M determinan cuántas filas produce una unión. `relationship` permite exigir una relación esperada.

## Ejemplo [1] · Exigir una relación muchos a uno

```r probar
pedidos |> left_join(clientes, by = c("cliente_id" = "id"), relationship = "many-to-one") |> nrow()
```

Cada pedido coincide con como máximo un cliente.

### Resultado

`6`.

## Para recordar

Comprueba claves antes de sumar importes después de un join.

## Nota

Requiere dplyr 1.1 o posterior; `na_matches = "never"` evita coincidencia entre claves NA.
