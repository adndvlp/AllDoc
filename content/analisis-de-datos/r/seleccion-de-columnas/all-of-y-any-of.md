---
titulo: all_of y any_of
orden: 40
busqueda:
  - selección dinámica
  - all_of
  - any_of
plantilla: curso
---

## Explicación

`all_of()` exige que existan todos los nombres de un vector; `any_of()` ignora los ausentes.

## Ejemplo [1] · Seleccionar nombres almacenados

```r probar
cols <- c("id", "monto")
pedidos |> select(all_of(cols))
```

El vector cols define la selección.

### Resultado

6 filas, dos columnas id y monto.

## Para recordar

Usa all_of para detectar cambios de esquema.
