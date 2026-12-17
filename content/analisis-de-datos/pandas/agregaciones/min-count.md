---
titulo: min_count
orden: 80
busqueda:
  - min_count
  - distinguir cero de ausencia
  - pandas agregaciones
plantilla: curso
---

## Explicación

Controla cuántos valores válidos necesita sum para devolver un resultado.

## Ejemplo [1] · Distinguir cero de ausencia

```python probar
s = pd.Series([np.nan,np.nan])
s.sum(), s.sum(min_count=1)
```

Evita convertir un conjunto sin datos en un cero aparente.

### Resultado · Ver resultado en pandas 2.2.3

```text
(0.0, nan)
```

## Para recordar

Evita convertir un conjunto sin datos en un cero aparente.
