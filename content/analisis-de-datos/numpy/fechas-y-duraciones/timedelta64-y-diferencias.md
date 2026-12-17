---
titulo: timedelta64 y diferencias
orden: 30
busqueda:
  - timedelta64 y diferencias
  - calcular días entre pedidos.
plantilla: curso
---

## Explicación

Restar fechas compatibles produce duraciones; sumar una duración desplaza una fecha.

## Ejemplo [1] · Calcular días entre pedidos

```python probar
print(np.diff(fechas))
print((fechas - fechas[0]) / np.timedelta64(1, 'D'))
print(fechas[0] + np.timedelta64(7, 'D'))
```

Divide una duración en días entre np.timedelta64(1, 'D') para obtener su magnitud.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[ 7 22  7 20  7]
[ 0.  7. 29. 36. 56. 63.]
2026-01-12
```

## Para recordar

Divide una duración en días entre np.timedelta64(1, 'D') para obtener su magnitud.
