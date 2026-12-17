---
titulo: Porcentajes y participación
orden: 20
busqueda:
  - Porcentajes y participación
  - calcular participación por sucursal.
plantilla: curso
---

## Explicación

Divide cada valor por el total y multiplica por 100 para expresar su participación.

## Ejemplo [1] · Calcular participación por sucursal

```python probar
t = ventas.sum(axis=1)
print((t / t.sum() * 100).round(2))
```

Si el total vale cero, el porcentaje no está definido.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[29.17 39.58 31.25]
```

## Para recordar

Si el total vale cero, el porcentaje no está definido.
