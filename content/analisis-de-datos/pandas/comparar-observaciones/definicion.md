---
titulo: Comparar observaciones
orden: 10
busqueda:
  - comparar observaciones
  - qué es comparar observaciones
  - cómo usar comparar observaciones en pandas
plantilla: curso
---

## Explicación

shift, diff y pct_change permiten comparar una observación con otra según el orden actual.

## Ejemplo [1] · Ver venta anterior y siguiente

```python probar
pd.DataFrame({'ventas':diario,'anterior':diario.shift(1),'siguiente':diario.shift(-1)})
```

Sin freq desplaza valores, no etiquetas de fechas.

### Resultado · Ver resultado en pandas 2.2.3

```text
            ventas  anterior  siguiente
2026-02-01     100       NaN      200.0
2026-02-02     200     100.0       50.0
2026-02-03      50     200.0      150.0
2026-02-04     150      50.0        NaN
```

## Para recordar

Ordenar es imprescindible antes de comparar periodos.
