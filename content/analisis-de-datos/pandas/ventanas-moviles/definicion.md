---
titulo: Ventanas móviles
orden: 10
busqueda:
  - ventanas móviles
  - qué es ventanas móviles
  - cómo usar ventanas móviles en pandas
plantilla: curso
---

## Explicación

Las ventanas calculan métricas sobre observaciones cercanas sin colapsar la serie.

## Ejemplo [1] · Calcular media y desviación móvil

```python probar
pd.DataFrame({'media':diario.rolling(2).mean(),'desviacion':diario.rolling(2).std()}).round(2)
```

min_periods controla cuándo existe un resultado válido.

### Resultado · Ver resultado en pandas 2.2.3

```text
            media  desviacion
2026-02-01    NaN         NaN
2026-02-02  150.0       70.71
2026-02-03  125.0      106.07
2026-02-04  100.0       70.71
```

## Para recordar

Define orden, tamaño y número mínimo de observaciones.
