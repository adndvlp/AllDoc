---
titulo: Selección de columnas
orden: 10
busqueda:
  - select
  - columnas
  - proyección
plantilla: curso
---

## Explicación

`select()` elige columnas de una tabla sin filtrar sus filas.

## Ejemplo [1] · Mostrar identificador e importe

```r probar
pedidos |> select(id, monto)
```

El orden de columnas sigue la selección.

### Resultado

6 filas; columnas id y monto: `(101,100)` a `(106,100)` con montos 100, 200, 300, 150, 50, 100.

## Para recordar

Seleccionar columnas no elimina registros.
