---
titulo: logistic, lowess y robust
orden: 40
busqueda:
  - logistic, lowess y robust
  - Estimar la probabilidad de superar una meta
plantilla: curso
---

## Explicación

Las opciones activan respectivamente regresión logística, suavizado local o ajuste robusto frente a valores extremos.

## Ejemplo [1] · Estimar la probabilidad de superar una meta

```python probar
sns.regplot(data=ventas, x="inversion", y="meta", logistic=True, ci=None, y_jitter=.03)
```

La respuesta vale 0 o 1; la curva estima probabilidad.

### Resultado

Ajuste logístico entre 0 y 1.

## Para recordar

Se usan por separado; requieren statsmodels.

## Nota

No interpretes el desplazamiento visual de puntos como probabilidades reales.
