---
titulo: Outliers con z-score
orden: 60
busqueda:
  - Outliers con z-score
  - identificar valores alejados más de tres desviaciones.
plantilla: curso
---

## Explicación

Una regla basada en desviaciones estándar marca valores alejados de la media; el umbral es una decisión analítica.

## Ejemplo [1] · Identificar valores alejados más de tres desviaciones

```python probar
a = np.array([100] * 15 + [1000])
z = (a - a.mean()) / a.std()
print(a[np.abs(z) > 3])
```

Funciona mejor con distribuciones apropiadas y puede ser sensible a los propios extremos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[1000]
```

## Para recordar

Funciona mejor con distribuciones apropiadas y puede ser sensible a los propios extremos.
