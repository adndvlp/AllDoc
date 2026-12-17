---
titulo: Potencia y tamaño de muestra
orden: 40
busqueda:
  - power
  - sample size
  - MDE
plantilla: curso
---

## Explicación

`power.prop.test()` estima tamaño por grupo para detectar una diferencia de proporciones con potencia y nivel especificados.

## Ejemplo [1] · Planificar un experimento

```r probar
ceiling(power.prop.test(p1 = .20, p2 = .25, power = .8, sig.level = .05)$n)
```

Se usa la aproximación de dos proporciones.

### Resultado

Aproximadamente 1,094 observaciones por grupo.

## Para recordar

Calcula la muestra antes del experimento; redondea hacia arriba.
