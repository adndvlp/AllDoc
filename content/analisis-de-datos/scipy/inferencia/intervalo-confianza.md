---
titulo: Intervalo de confianza de la media
orden: 70
busqueda:
  - confidence_interval
  - t.interval
  - IC
  - "95"
plantilla: curso
---

## Explicación

Un intervalo de confianza cuantifica incertidumbre sobre un parámetro mediante un procedimiento con cobertura a largo plazo.

## Ejemplo [1] · Obtener IC de la media

```python probar
r = stats.ttest_1samp(canal_a, 100).confidence_interval(confidence_level=0.95)
print(round(r.low, 2), round(r.high, 2))
```

Se usa el intervalo t para media con desviación desconocida.

### Resultado

```text
106.66 127.84
```

## Para recordar

No significa que el 95% de los datos esté dentro.
