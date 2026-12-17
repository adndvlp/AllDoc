---
titulo: linspace
orden: 30
busqueda:
  - linspace
  - crear cinco tasas de descuento.
plantilla: curso
---

## Explicación

Genera una cantidad fija de puntos equidistantes entre dos extremos.

## Ejemplo [1] · Crear cinco tasas de descuento

```python probar
print(np.linspace(0, 0.2, 5))
```

El tercer argumento es el número de puntos, no el paso; incluye el final por defecto.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[0.   0.05 0.1  0.15 0.2 ]
```

## Para recordar

El tercer argumento es el número de puntos, no el paso; incluye el final por defecto.
