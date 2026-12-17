---
titulo: Espacios y reemplazos
orden: 30
busqueda:
  - TRIM
  - REPLACE
  - str_replace_all
plantilla: curso
---

## Explicación

`trimws()` o `str_trim()` eliminan espacios de los extremos; `str_squish()` normaliza espacios internos.

## Ejemplo [1] · Normalizar un nombre

```r probar
stringr::str_squish("  Ana   López  ")
```

También reduce espacios interiores.

### Resultado

`"Ana López"`.

## Para recordar

Usa limpieza antes de comparar claves textuales.
