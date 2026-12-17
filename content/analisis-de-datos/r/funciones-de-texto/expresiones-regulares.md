---
titulo: Expresiones regulares
orden: 50
busqueda:
  - regex
  - grepl
  - str_detect
  - LIKE
plantilla: curso
---

## Explicación

Un patrón regex describe texto: `^` inicio, `$` final, `.` cualquier carácter, `+` una o más repeticiones.

## Ejemplo [1] · Detectar correos mexicanos

```r probar
stringr::str_detect(leads$email, "[.]mx$")
```

`[.]` representa un punto literal.

### Resultado

`c(TRUE, TRUE, TRUE, NA, TRUE)`.

## Para recordar

Escapa metacaracteres o usa búsqueda literal.

## Nota

No valida por completo una dirección de correo.
