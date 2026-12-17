---
titulo: Separar y unir columnas
orden: 30
busqueda:
  - separate
  - unite
  - dividir columna
plantilla: curso
---

## Explicación

`separate_wider_delim()` divide cadenas delimitadas; `unite()` combina columnas.

## Ejemplo [1] · Separar país y código

```r probar
tibble::tibble(codigo = c("MX-001", "ES-002")) |>
  separate_wider_delim(codigo, delim = "-", names = c("pais", "id"))
```

El identificador sigue siendo texto.

### Resultado

Filas `(MX,"001")`, `(ES,"002")`.

## Para recordar

Define el separador y controla piezas faltantes.

## Nota

separate_wider_delim requiere tidyr 1.3 o posterior.
