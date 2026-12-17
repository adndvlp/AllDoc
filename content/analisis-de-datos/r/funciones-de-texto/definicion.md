---
titulo: Funciones de texto
orden: 10
busqueda:
  - stringr
  - texto
  - string
plantilla: curso
---

## Explicación

R base y stringr permiten limpiar, comparar y extraer caracteres de cadenas.

## Ejemplo [1] · Normalizar mayúsculas

```r probar
stringr::str_to_upper(c("mx", "es"))
```

Se convierte cada cadena.

### Resultado

`c("MX", "ES")`.

## Para recordar

Las funciones de stringr suelen trabajar con vectores.

## Nota

Requiere stringr en las fichas que usan `str_*`.
