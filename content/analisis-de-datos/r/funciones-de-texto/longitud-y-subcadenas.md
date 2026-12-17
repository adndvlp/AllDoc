---
titulo: Longitud y subcadenas
orden: 20
busqueda:
  - longitud
  - substring
  - substr
plantilla: curso
---

## Explicación

`nchar()` y `str_length()` cuentan caracteres; `substr()` y `str_sub()` extraen posiciones.

## Ejemplo [1] · Extraer prefijos

```r probar
stringr::str_sub(c("MX-001", "ES-002"), 1, 2)
```

Los límites son inclusivos.

### Resultado

`c("MX", "ES")`.

## Para recordar

Las posiciones de texto empiezan en 1.
