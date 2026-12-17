---
titulo: Simulación Monte Carlo
orden: 60
busqueda:
  - Monte Carlo
  - simulación
  - replicar
plantilla: curso
---

## Explicación

Monte Carlo aproxima cantidades mediante muchas realizaciones aleatorias de un modelo.

## Ejemplo [1] · Simular ingresos por conversiones

```r probar
set.seed(42)
x <- rbinom(10000, size = 100, prob = .2) * 10
mean(x)
```

Cada réplica simula 100 visitas y 10 unidades monetarias por conversión.

### Resultado

Valor cercano a 200; varía por simulación.

## Para recordar

Una simulación refleja los supuestos de entrada, no predice automáticamente la realidad.
