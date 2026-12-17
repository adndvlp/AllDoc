---
titulo: Regresión lineal simple
orden: 10
busqueda:
  - linregress
  - regresion
  - pendiente
  - intercepto
plantilla: curso
---

## Explicación

Ajusta una recta y = intercept + slope*x a pares de observaciones minimizando los residuos cuadrados en y.

## Ejemplo [1] · Ajustar ingresos frente a publicidad

```python probar
r = stats.linregress(publicidad, ingresos)
print(round(r.slope, 3), round(r.intercept, 3))
```

Los coeficientes describen la recta de mínimos cuadrados.

### Resultado

```text
2.1 0.7
```

## Para recordar

La pendiente expresa el cambio estimado de y por unidad de x.
