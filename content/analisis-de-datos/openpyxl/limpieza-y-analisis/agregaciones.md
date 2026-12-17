---
titulo: Agregaciones
orden: 80
busqueda:
  - total
  - promedio
  - min
  - max
  - conteo
plantilla: curso
---

## Explicación

Calcula métricas con sum, len, min, max y operaciones aritméticas.

## Ejemplo [1] · Calcular total, promedio y extremos

```python probar
importes = [r[3]*r[4] for r in ws.iter_rows(min_row=2,values_only=True)]
print(sum(importes),sum(importes)/len(importes),min(importes),max(importes))
```

### Resultado

2690 538.0 40 1600.

## Para recordar

Excluye faltantes según la regla de negocio; no supongas que son cero.
