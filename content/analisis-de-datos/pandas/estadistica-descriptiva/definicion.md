---
titulo: Estadística descriptiva
orden: 10
busqueda:
  - estadística descriptiva
  - qué es estadística descriptiva
  - cómo usar estadística descriptiva en pandas
plantilla: curso
---

## Explicación

Describe distribución, asociación y dispersión para interpretar métricas.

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

Una asociación no demuestra causalidad.
