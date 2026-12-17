---
titulo: Ordenamiento y primeras filas
orden: 10
busqueda:
  - ORDER BY
  - arrange
  - desc
plantilla: curso
---

## Explicación

`arrange()` ordena filas; `desc()` invierte un criterio.

## Ejemplo [1] · Ordenar importes descendentes

```r probar
pedidos |> arrange(desc(monto), id) |> pull(id)
```

Los dos importes 100 se ordenan por id.

### Resultado

`c(103, 102, 104, 101, 106, 105)`.

## Para recordar

Los criterios siguientes desempatan a los anteriores.
