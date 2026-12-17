---
titulo: Pruebas t
orden: 30
busqueda:
  - t test
  - Welch
  - muestras pareadas
plantilla: curso
---

## Explicación

`t.test()` compara medias; Welch es la opción independiente por defecto, y `paired = TRUE` compara diferencias emparejadas.

## Ejemplo [1] · Comparar dos muestras independientes

```r probar
t.test(c(10, 12, 14), c(8, 10, 12))$estimate
```

El test contrasta la diferencia de medias; también devuelve p-value e intervalo.

### Resultado

Medias 12 y 10.

## Para recordar

El diseño determina si las muestras son independientes o pareadas.
