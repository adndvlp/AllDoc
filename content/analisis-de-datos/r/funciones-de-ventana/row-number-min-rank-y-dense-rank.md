---
titulo: row_number, min_rank y dense_rank
orden: 20
busqueda:
  - ROW_NUMBER
  - RANK
  - DENSE_RANK
plantilla: curso
---

## Explicación

`row_number()` asigna posiciones únicas; `min_rank()` conserva empates con saltos; `dense_rank()` conserva empates sin saltos.

## Ejemplo [1] · Comparar rankings con empate

```r probar
x <- c(200, 100, 100, 50)
tibble::tibble(x, fila = row_number(desc(x)), rango = min_rank(desc(x)), denso = dense_rank(desc(x)))
```

Cada función trata los empates de forma distinta.

### Resultado

Filas `(200,1,1,1)`, `(100,2,2,2)`, `(100,3,2,2)`, `(50,4,4,3)`.

## Para recordar

Usa `desc()` para que el mayor valor tenga rango 1.
