---
titulo: Numeric e integer
orden: 20
busqueda:
  - numeric
  - double
  - integer
  - números
plantilla: curso
---

## Explicación

Los doubles representan números de punto flotante; los integer se crean con sufijo `L`.

## Ejemplo [1] · Distinguir almacenamiento

```r probar
c(typeof(1L), typeof(1))
```

El sufijo L fuerza entero.

### Resultado

`c("integer", "double")`.

## Para recordar

`1L` y `1` pueden tener distinto tipo.
