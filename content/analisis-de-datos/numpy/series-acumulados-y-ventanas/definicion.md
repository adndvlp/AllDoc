---
titulo: Series, acumulados y ventanas
orden: 10
busqueda:
  - Series, acumulados y ventanas
  - calcular ventas acumuladas y factores compuestos
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

Los acumulados y las diferencias describen cambios en observaciones ordenadas. Las ventanas móviles calculan métricas sobre intervalos consecutivos.

## Ejemplo [1] · Calcular ventas acumuladas y factores compuestos

```python probar
print(np.cumsum(importes))
print(np.cumprod([1.1, 1.2, 0.9]).round(3))
```

Cada posición incluye el valor actual y los anteriores; el producto usa factores en lugar de importes.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[ 100  350  500  900 1200 1400]
[1.1   1.32  1.188]
```

## Para recordar

Ordena los datos temporalmente antes de calcular; NumPy no conoce por sí mismo las fechas.
