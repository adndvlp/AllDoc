---
titulo: random, integers y uniform
orden: 30
busqueda:
  - random, integers y uniform
  - simular tasas, cantidades y descuentos.
plantilla: curso
---

## Explicación

random genera valores en [0,1), integers enteros con límite alto excluido por defecto, uniform valores de una distribución uniforme.

## Ejemplo [1] · Simular tasas, cantidades y descuentos

```python probar
r = np.random.default_rng(42)
print(r.random(3).round(3))
print(r.integers(1, 7, size=4))
print(r.uniform(0, 20, size=3).round(2))
```

Indica size para producir varios valores o una matriz.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[0.774 0.439 0.859]
[1 5 2 1]
[19.51 15.22 15.72]
```

## Para recordar

Indica size para producir varios valores o una matriz.

## Nota

La salida corresponde a la semilla y al orden de llamadas del ejemplo en NumPy 2.3.5.
