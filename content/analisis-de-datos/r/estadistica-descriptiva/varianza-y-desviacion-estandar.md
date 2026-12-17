---
titulo: Varianza y desviación estándar
orden: 30
busqueda:
  - var
  - sd
  - desviación
  - varianza
plantilla: curso
---

## Explicación

`var()` y `sd()` estiman dispersión muestral usando denominador n−1.

## Ejemplo [1] · Calcular dispersión de tres ventas

```r probar
c(varianza = var(c(10, 20, 30)), sd = sd(c(10, 20, 30)))
```

Los valores están separados de la media por 10, 0 y 10.

### Resultado

varianza 100, desviación 10.

## Para recordar

La desviación estándar está en las unidades originales.
