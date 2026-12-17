---
titulo: semi_join y anti_join
orden: 30
busqueda:
  - EXISTS
  - NOT EXISTS
  - anti join
plantilla: curso
---

## Explicación

`semi_join()` conserva filas con coincidencia sin añadir columnas; `anti_join()` conserva las que no coinciden.

## Ejemplo [1] · Encontrar clientes sin pedidos

```r probar
clientes |> anti_join(pedidos, by = c("id" = "cliente_id")) |> pull(nombre)
```

No hace falta comprobar una columna NA.

### Resultado

`c("Pedro", "Sofia")`.

## Para recordar

Estas operaciones filtran sin multiplicar filas de la izquierda.
