---
titulo: División y porcentajes
orden: 40
busqueda:
  - ratio
  - porcentaje
  - dividir por cero
plantilla: curso
---

## Explicación

Una proporción divide una parte entre un total; la división por cero puede producir Inf o NaN.

## Ejemplo [1] · Calcular tasa de cumplimiento

```r probar
100 * mean(pedidos$estado == "completado")
```

TRUE aporta 1 y FALSE aporta 0.

### Resultado

`83.33333` aproximadamente.

## Para recordar

Protege el denominador antes de interpretar el resultado.
