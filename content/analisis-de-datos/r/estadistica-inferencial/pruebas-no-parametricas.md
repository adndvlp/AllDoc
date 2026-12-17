---
titulo: Pruebas no paramétricas
orden: 60
busqueda:
  - Wilcoxon
  - Mann Whitney
  - Kruskal Wallis
plantilla: curso
---

## Explicación

`wilcox.test()` y `kruskal.test()` usan rangos para contrastar distribuciones bajo sus respectivos supuestos.

## Ejemplo [1] · Comparar dos grupos por rangos

```r probar
wilcox.test(c(1, 2, 3), c(4, 5, 6), exact = TRUE)$p.value
```

No hay empates; todos los valores del primer grupo son menores.

### Resultado

`0.1` para alternativa bilateral.

## Para recordar

No interpretes automáticamente una prueba de rangos como prueba de medias.
