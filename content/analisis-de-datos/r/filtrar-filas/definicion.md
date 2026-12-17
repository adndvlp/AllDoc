---
titulo: Filtrar filas
orden: 10
busqueda:
  - filter
  - WHERE
  - condiciones
plantilla: curso
---

## Explicación

`filter()` conserva filas cuyas condiciones son TRUE; descarta FALSE y NA.

## Ejemplo [1] · Conservar pedidos completados

```r probar
pedidos |> filter(estado == "completado") |> pull(id)
```

`pull()` extrae la columna como vector.

### Resultado

`c(101, 102, 103, 105, 106)`.

## Para recordar

El filtro opera sobre filas y no cambia las columnas.
