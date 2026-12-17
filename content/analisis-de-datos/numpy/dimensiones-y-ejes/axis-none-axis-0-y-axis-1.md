---
titulo: axis=None, axis=0 y axis=1
orden: 20
busqueda:
  - axis=None, axis=0 y axis=1
  - obtener totales globales y por dimensión.
plantilla: curso
---

## Explicación

Sin axis se reducen todos los elementos. En una matriz axis=0 reduce filas y axis=1 reduce columnas.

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

axis=0 da un resultado por columna; axis=1 da uno por fila.
