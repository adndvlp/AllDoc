---
titulo: Conservar una fila por clave
orden: 30
busqueda:
  - deduplicar
  - keep_all
plantilla: curso
---

## Explicación

`distinct(clave, .keep_all = TRUE)` mantiene la primera fila por clave.

## Ejemplo [1] · Conservar el primer lead por email informado

```r probar
leads |> filter(!is.na(email)) |> arrange(id) |> distinct(email, .keep_all = TRUE) |> pull(id)
```

El lead 3 se descarta por repetir el email del 1.

### Resultado

`c(1, 2, 5)`.

## Para recordar

Ordena primero según la regla de prioridad.
