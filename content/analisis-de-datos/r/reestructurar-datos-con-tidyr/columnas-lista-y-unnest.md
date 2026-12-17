---
titulo: Columnas lista y unnest
orden: 40
busqueda:
  - nested data
  - list-column
  - unnest
plantilla: curso
---

## Explicación

Una list-column contiene objetos por fila; `unnest_longer()` expande sus elementos en nuevas filas.

## Ejemplo [1] · Expandir etiquetas de clientes

```r probar
tibble::tibble(id = 1:2, etiquetas = list(c("web", "app"), "web")) |> unnest_longer(etiquetas)
```

El cliente 1 produce dos filas.

### Resultado

Tres filas `(1,web)`, `(1,app)`, `(2,web)`.

## Para recordar

Expandir puede multiplicar el número de filas.
