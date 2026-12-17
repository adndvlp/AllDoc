---
titulo: Rendimiento y datos grandes
orden: 10
busqueda:
  - performance
  - profiling
  - benchmark
plantilla: curso
---

## Explicación

Optimizar consiste en medir tiempo y memoria, identificar cuellos de botella y reducir trabajo innecesario sin alterar resultados.

## Ejemplo [1] · Medir un cálculo

```r probar
system.time(sum(seq_len(100000)))
```

system.time mide la evaluación de la expresión.

### Resultado

Tiempo de usuario, sistema y transcurrido; depende del equipo.

## Para recordar

Mide antes de optimizar; verifica equivalencia después.
