---
titulo: resample
orden: 40
busqueda:
  - resample
  - calcular ingresos mensuales
  - pandas series temporales
plantilla: curso
---

## Explicación

Reagrupa un índice temporal según una frecuencia y luego agrega.

## Ejemplo [1] · Calcular ingresos mensuales

```python probar
pedidos.set_index('fecha')['monto'].resample('MS').sum()
```

MS representa inicio de mes; ME fin de mes en pandas 2.2+.

### Resultado · Ver resultado en pandas 2.2.3

```text
fecha
2026-02-01    700
2026-03-01    450
Freq: MS
```

## Para recordar

MS representa inicio de mes; ME fin de mes en pandas 2.2+.
