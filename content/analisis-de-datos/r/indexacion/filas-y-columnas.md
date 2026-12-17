---
titulo: Filas y columnas
orden: 50
busqueda:
  - indexación 2D
  - filas columnas
plantilla: curso
---

## Explicación

`tabla[filas, columnas]` selecciona ambos ejes; `drop = FALSE` conserva dimensiones en data frames base.

## Ejemplo [1] · Seleccionar dos filas y una columna

```r probar
pedidos[1:2, "monto"]
```

Un tibble conserva su estructura tabular.

### Resultado

Tibble de 2×1 con montos 100 y 200.

## Para recordar

La coma separa filas de columnas.
