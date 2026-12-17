---
titulo: Cuantiles, outliers y estadística robusta
orden: 10
busqueda:
  - percentil
  - outlier
  - iqr
  - robusta
plantilla: curso
---

## Explicación

Los cuantiles localizan posiciones y las medidas robustas reducen la influencia de valores extremos. Un outlier es una observación inusual, no necesariamente errónea.

## Ejemplo [1] · Calcular el rango intercuartílico

```python probar
print(stats.iqr(ventas))
```

IQR es Q3 menos Q1.

### Resultado

```text
20.0
```

## Para recordar

Investiga los extremos antes de eliminarlos.
