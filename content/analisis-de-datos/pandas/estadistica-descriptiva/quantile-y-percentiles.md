---
titulo: quantile y percentiles
orden: 20
busqueda:
  - quantile y percentiles
  - calcular cuartiles
  - pandas estadística descriptiva
plantilla: curso
---

## Explicación

Devuelve el valor situado en una fracción de la distribución ordenada.

## Ejemplo [1] · Calcular cuartiles

```python probar
pedidos['monto'].quantile([0.25,0.5,0.75])
```

0.5 es la mediana; 0.9 el percentil 90.

### Resultado · Ver resultado en pandas 2.2.3

```text
0.25    125.0
0.50    150.0
0.75    200.0
```

## Para recordar

0.5 es la mediana; 0.9 el percentil 90.
