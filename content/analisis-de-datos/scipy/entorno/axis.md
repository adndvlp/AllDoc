---
titulo: Arreglos y axis
orden: 30
busqueda:
  - axis
  - "0"
  - axis
  - "1"
  - columnas
  - filas
plantilla: curso
---

## Explicación

`axis` indica la dimensión sobre la que se reduce un arreglo.

## Ejemplo [1] · Calcular la media por sucursal y por periodo

```python probar
print(stats.describe(matriz, axis=1).mean)
print(stats.describe(matriz, axis=0).mean)
```

El primer resultado resume cada fila y el segundo cada columna.

### Resultado

```text
[20. 50.]
[25. 35. 45.]
```

## Para recordar

axis=0 reduce filas; axis=1 reduce columnas en 2D.
