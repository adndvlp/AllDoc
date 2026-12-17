---
titulo: expanding
orden: 40
busqueda:
  - expanding
  - calcular media histórica
  - pandas ventanas móviles
plantilla: curso
---

## Explicación

Incluye todas las observaciones desde el inicio hasta la fila actual.

## Ejemplo [1] · Calcular media histórica

```python probar
diario.expanding().mean().round(2)
```

La ventana se amplía con cada registro.

### Resultado · Ver resultado en pandas 2.2.3

```text
2026-02-01    100.00
2026-02-02    150.00
2026-02-03    116.67
2026-02-04    125.00
Freq: D
```

## Para recordar

La ventana se amplía con cada registro.
