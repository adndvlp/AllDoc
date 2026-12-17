---
titulo: Dimensiones y ejes
orden: 10
busqueda:
  - Dimensiones y ejes
  - obtener totales globales y por dimensión
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

Cada dimensión tiene un eje numerado desde cero. Las operaciones pueden recorrer todo el array o reducir un eje concreto.

## Ejemplo [1] · Obtener totales globales y por dimensión

```python probar
print(np.sum(ventas))
print(np.sum(ventas, axis=0))
print(np.sum(ventas, axis=1))
```

Las tres líneas muestran el total general, los totales por trimestre y los totales por sucursal, respectivamente.

### Resultado · Ver resultado en NumPy 2.3.5

```text
2400
[450 550 650 750]
[700 950 750]
```

## Para recordar

axis indica el eje sobre el que se opera, no necesariamente el que queda.
