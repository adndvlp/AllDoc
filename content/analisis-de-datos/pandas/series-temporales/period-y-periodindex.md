---
titulo: Period y PeriodIndex
orden: 30
busqueda:
  - period y periodindex
  - sumar ventas por mes sin mezclar años
  - pandas series temporales
plantilla: curso
---

## Explicación

Un periodo representa un intervalo de calendario y no un instante concreto.

## Ejemplo [1] · Sumar ventas por mes sin mezclar años

```python probar
pedidos.groupby(pedidos['fecha'].dt.to_period('M'))['monto'].sum()
```

to_period('M') representa meses completos.

### Resultado · Ver resultado en pandas 2.2.3

```text
fecha
2026-02    700
2026-03    450
Freq: M
```

## Para recordar

to_period('M') representa meses completos.
