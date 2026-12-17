---
titulo: Residuos
orden: 50
busqueda:
  - residuals
  - regresion
  - errores
plantilla: curso
---

## Explicación

Un residuo es el valor observado menos el predicho por el modelo.

## Ejemplo [1] · Calcular residuos del modelo

```python probar
r = stats.linregress(publicidad, ingresos)
pred = r.intercept+r.slope*publicidad
print(np.round(ingresos-pred, 3))
```

Un patrón sistemático indicaría que una recta podría ser insuficiente.

### Resultado

```text
[ 0.2  0.1  0.  -1.1  0.8]
```

## Para recordar

Examina patrones y valores extremos antes de interpretar.
