---
titulo: ewm
orden: 50
busqueda:
  - ewm
  - suavizar ventas con media exponencial
  - pandas ventanas móviles
plantilla: curso
---

## Explicación

Aplica pesos decrecientes a observaciones antiguas; alpha define la velocidad de ajuste.

## Ejemplo [1] · Suavizar ventas con media exponencial

```python probar
diario.ewm(alpha=0.5,adjust=False).mean().round(2)
```

Un alpha alto da más peso a datos recientes.

### Resultado · Ver resultado en pandas 2.2.3

```text
2026-02-01    100.0
2026-02-02    150.0
2026-02-03    100.0
2026-02-04    125.0
Freq: D
```

## Para recordar

Un alpha alto da más peso a datos recientes.
