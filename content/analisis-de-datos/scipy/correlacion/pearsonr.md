---
titulo: Pearson
orden: 20
busqueda:
  - pearsonr
  - r
  - correlacion
  - lineal
plantilla: curso
---

## Explicación

Mide dirección e intensidad de la relación lineal.

## Ejemplo [1] · Medir correlación lineal

```python probar
r = stats.pearsonr(publicidad, ingresos)
print(round(r.statistic, 4))
```

Los valores crecen aproximadamente juntos.

### Resultado

```text
0.9791
```

## Para recordar

Cerca de cero no descarta relaciones no lineales.
