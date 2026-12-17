---
titulo: Métodos de distribuciones
orden: 10
busqueda:
  - pdf
  - pmf
  - cdf
  - sf
  - ppf
  - rvs
  - fit
  - interval
plantilla: curso
---

## Explicación

Los objetos de distribución ofrecen métodos para consultar probabilidades, cuantiles, generar muestras y ajustar parámetros.

## Ejemplo [1] · Calcular percentil 90 de un modelo

```python probar
print(round(stats.norm.ppf(0.9, loc=100, scale=20), 2))
```

El 90% de la distribución queda hasta ese importe.

### Resultado

```text
125.63
```

## Para recordar

CDF convierte valor en probabilidad; PPF hace lo inverso.
