---
titulo: diff
orden: 30
busqueda:
  - diff
  - medir cambio diario
  - pandas comparar observaciones
plantilla: curso
---

## Explicación

Resta el valor anterior al actual por defecto.

## Ejemplo [1] · Medir cambio diario

```python probar
diario.diff()
```

La primera diferencia carece de observación previa.

### Resultado · Ver resultado en pandas 2.2.3

```text
2026-02-01      NaN
2026-02-02    100.0
2026-02-03   -150.0
2026-02-04    100.0
Freq: D
```

## Para recordar

La primera diferencia carece de observación previa.
