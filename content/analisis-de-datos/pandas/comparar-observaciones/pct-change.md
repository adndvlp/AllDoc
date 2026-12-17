---
titulo: pct_change
orden: 40
busqueda:
  - pct_change
  - calcular variación porcentual
  - pandas comparar observaciones
plantilla: curso
---

## Explicación

Calcula cambio relativo, no porcentaje ya multiplicado por cien.

## Ejemplo [1] · Calcular variación porcentual

```python probar
(diario.pct_change(fill_method=None)*100).round(2)
```

Multiplica por 100; fill_method=None evita rellenar faltantes.

### Resultado · Ver resultado en pandas 2.2.3

```text
2026-02-01      NaN
2026-02-02    100.0
2026-02-03    -75.0
2026-02-04    200.0
Freq: D
```

## Para recordar

Multiplica por 100; fill_method=None evita rellenar faltantes.
