---
titulo: Extraer y sustituir patrones
orden: 60
busqueda:
  - regex
  - extracción
  - reemplazo
plantilla: curso
---

## Explicación

`str_extract()` devuelve la coincidencia; `str_replace_all()` sustituye todas las coincidencias.

## Ejemplo [1] · Extraer número de un cupón

```r probar
stringr::str_extract(c("A10", "B5", "sin"), "[0-9]+")
```

Se extrae un bloque de dígitos.

### Resultado

`c("10", "5", NA)`.

## Para recordar

Una coincidencia ausente produce NA en str_extract.
