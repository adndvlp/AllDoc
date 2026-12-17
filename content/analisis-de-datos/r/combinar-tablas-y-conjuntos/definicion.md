---
titulo: Combinar tablas y conjuntos
orden: 10
busqueda:
  - rbind
  - cbind
  - UNION ALL
  - bind_rows
plantilla: curso
---

## Explicación

`bind_rows()` apila filas por nombre de columna; `bind_cols()` coloca columnas lado a lado por posición.

## Ejemplo [1] · Apilar dos periodos

```r probar
bind_rows(tibble::tibble(monto = 100), tibble::tibble(monto = 200))
```

Las columnas coinciden por nombre.

### Resultado

Dos filas con montos 100 y 200.

## Para recordar

Usa join si necesitas alinear por clave, no por posición.
