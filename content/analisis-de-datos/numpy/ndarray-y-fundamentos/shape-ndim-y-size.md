---
titulo: shape, ndim y size
orden: 40
busqueda:
  - shape, ndim y size
  - inspeccionar la matriz de ventas.
plantilla: curso
---

## Explicación

shape da el tamaño de cada eje, ndim cuenta ejes y size cuenta elementos totales.

## Ejemplo [1] · Inspeccionar la matriz de ventas

```python probar
print(ventas.shape, ventas.ndim, ventas.size)
```

La matriz compartida tiene tres sucursales y cuatro trimestres: dos ejes y doce elementos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
(3, 4) 2 12
```

## Para recordar

Una matriz de 3 filas y 4 columnas tiene shape (3, 4) y size 12.
