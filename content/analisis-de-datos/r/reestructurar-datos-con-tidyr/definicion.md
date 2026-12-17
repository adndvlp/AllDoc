---
titulo: Reestructurar datos con tidyr
orden: 10
busqueda:
  - tidy data
  - pivot
  - reshape
  - tidyr
plantilla: curso
---

## Explicación

En datos ordenados (tidy data), cada variable es una columna y cada observación una fila; tidyr cambia la estructura para conseguirlo.

## Ejemplo [1] · Convertir meses de columnas a filas

```r probar
tibble::tibble(pais = "MX", marzo = 300, abril = 100) |>
  pivot_longer(c(marzo, abril), names_to = "mes", values_to = "ventas")
```

Los nombres de meses pasan a una columna.

### Resultado

Dos filas `(MX,marzo,300)`, `(MX,abril,100)`.

## Para recordar

Identifica qué representa una fila antes de pivotar.
