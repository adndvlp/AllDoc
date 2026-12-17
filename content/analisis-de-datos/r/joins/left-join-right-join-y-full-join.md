---
titulo: left_join, right_join y full_join
orden: 20
busqueda:
  - LEFT JOIN
  - RIGHT JOIN
  - FULL JOIN
  - NA
plantilla: curso
---

## Explicación

Conservan respectivamente las filas de la izquierda, derecha o ambas aunque no tengan coincidencia.

## Ejemplo [1] · Conservar clientes sin pedidos

```r probar
clientes |> left_join(pedidos, by = c("id" = "cliente_id")) |> select(nombre, monto)
```

La tabla izquierda determina los clientes conservados.

### Resultado

8 filas: Ana 100 y 200; Luis 300 y 100; Marta 150 y 50; Pedro NA; Sofia NA.

## Para recordar

Los campos sin coincidencia se rellenan con NA.
