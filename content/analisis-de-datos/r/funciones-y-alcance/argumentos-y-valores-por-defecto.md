---
titulo: Argumentos y valores por defecto
orden: 20
busqueda:
  - default
  - argumentos nombrados
  - dots
plantilla: curso
---

## Explicación

Los parámetros pueden tener valores predeterminados; los argumentos nombrados permiten seleccionar qué parámetro modificar.

## Ejemplo [1] · Cambiar la tasa

```r probar
neto <- function(monto, tasa = 0.1) monto * (1 - tasa)
neto(200, tasa = 0.25)
```

La llamada reemplaza la tasa por defecto.

### Resultado

`150`.

## Para recordar

Nombra los argumentos cuando no sean evidentes.
