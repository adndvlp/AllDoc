---
titulo: Funciones de ventana
orden: 10
busqueda:
  - window functions
  - OVER
  - ranking
  - acumulado
plantilla: curso
---

## Explicación

Las operaciones de ventana calculan valores usando otras filas sin reducir la tabla. Con dplyr se suelen combinar `mutate()`, orden y agrupación.

## Ejemplo [1] · Añadir el total a cada pedido

```r probar
pedidos |> mutate(total = sum(monto)) |> pull(total)
```

La suma se añade a cada fila sin reducirlas.

### Resultado

Seis valores iguales a 900.

## Para recordar

Ordena antes de usar funciones que dependen de la fila anterior.
