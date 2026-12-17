---
titulo: Joins
orden: 10
busqueda:
  - JOIN
  - unir tablas
  - clave
  - merge
plantilla: curso
---

## Explicación

Un join combina tablas mediante claves relacionadas. `inner_join()` conserva coincidencias de ambas tablas.

## Ejemplo [1] · Añadir nombre del cliente a cada pedido

```r probar
pedidos |> inner_join(clientes, by = c("cliente_id" = "id")) |> select(id, nombre)
```

La clave de la izquierda se llama cliente_id; la de la derecha id.

### Resultado

6 filas: `(101,Ana)`, `(102,Ana)`, `(103,Luis)`, `(104,Marta)`, `(105,Marta)`, `(106,Luis)`.

## Para recordar

Identifica la clave y la granularidad antes de unir.
