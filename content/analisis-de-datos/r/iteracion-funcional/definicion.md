---
titulo: Iteración funcional
orden: 10
busqueda:
  - apply
  - map
  - programación funcional
plantilla: curso
---

## Explicación

Las funciones de la familia apply y purrr aplican operaciones repetidas sobre estructuras sin escribir el bucle manualmente.

## Ejemplo [1] · Aplicar una función a un vector

```r probar
lapply(c(10, 20), function(x) x * 2)
```

`lapply()` siempre devuelve lista.

### Resultado

Lista con 20 y 40.

## Para recordar

Elige según estructura de entrada y tipo de salida.
