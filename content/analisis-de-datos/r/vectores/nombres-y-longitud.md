---
titulo: Nombres y longitud
orden: 30
busqueda:
  - names
  - length
  - vector nombrado
plantilla: curso
---

## Explicación

`names()` asigna etiquetas a elementos; `length()` cuenta elementos.

## Ejemplo [1] · Etiquetar ventas

```r probar
x <- c(MX = 300, ES = 100)
length(x)
x["ES"]
```

El índice puede ser un nombre.

### Resultado

Longitud 2 y vector nombrado `ES = 100`.

## Para recordar

El nombre no cambia la posición del elemento.
