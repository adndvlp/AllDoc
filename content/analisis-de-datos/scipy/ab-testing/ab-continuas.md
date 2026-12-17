---
titulo: Comparar una métrica continua
orden: 40
busqueda:
  - ttest_ind
  - ab
  - ventas
  - ticket
  - promedio
plantilla: curso
---

## Explicación

Welch contrasta medias de grupos independientes; el intervalo de diferencia ayuda a evaluar el tamaño de efecto.

## Ejemplo [1] · Estimar cambio de importe B-A

```python probar
r = stats.ttest_ind(canal_b, canal_a, equal_var=False)
ic = r.confidence_interval()
print(round(canal_b.mean()-canal_a.mean(), 2), round(ic.low, 2), round(ic.high, 2))
```

La unidad de análisis debe ser independiente.

### Resultado

```text
15.12 -0.16 30.41
```

## Para recordar

No confundas ventas por usuario con ventas por pedido.
