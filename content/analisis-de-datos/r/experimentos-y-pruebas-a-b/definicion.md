---
titulo: Experimentos y pruebas A/B
orden: 10
busqueda:
  - A/B testing
  - conversión
  - experimento
plantilla: curso
---

## Explicación

Un experimento A/B compara variantes con asignación aleatoria y una métrica definida antes de analizar resultados.

## Ejemplo [1] · Calcular conversión por variante

```r probar
data.frame(variante = c("A", "B"), visitas = c(100, 100), compras = c(20, 25)) |> mutate(conversion = compras / visitas)
```

El denominador son las visitas en este ejemplo.

### Resultado

A=0.20, B=0.25.

## Para recordar

Define unidad de aleatorización, ventana, métrica y criterio de decisión.
