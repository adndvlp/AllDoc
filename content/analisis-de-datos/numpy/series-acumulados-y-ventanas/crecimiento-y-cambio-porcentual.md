---
titulo: Crecimiento y cambio porcentual
orden: 40
busqueda:
  - Crecimiento y cambio porcentual
  - calcular crecimiento mensual.
plantilla: curso
---

## Explicación

El cambio relativo se obtiene dividiendo la diferencia por el valor anterior.

## Ejemplo [1] · Calcular crecimiento mensual

```python probar
print((np.diff(serie) / serie[:-1] * 100).round(2))
```

serie[:-1] alinea cada diferencia con el valor del periodo inmediatamente anterior.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[ 20.    -8.33  45.45 -12.5   42.86]
```

## Para recordar

Si el valor anterior es cero, el crecimiento relativo no está definido.
