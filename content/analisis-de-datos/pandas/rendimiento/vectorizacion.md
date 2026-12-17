---
titulo: Vectorización
orden: 20
busqueda:
  - vectorización
  - multiplicar cantidades por precios
  - pandas rendimiento
plantilla: curso
---

## Explicación

Opera sobre columnas completas en lugar de iterar cada fila en Python.

## Ejemplo [1] · Multiplicar cantidades por precios

```python probar
(detalle['cantidad']*detalle['precio_unitario']).head(4)
```

La vectorización expresa el cálculo directamente; no garantiza rapidez en todos los casos.

### Resultado · Ver resultado en pandas 2.2.3

```text
0     50
1     50
2    200
3    150
```

## Para recordar

La vectorización expresa el cálculo directamente; no garantiza rapidez en todos los casos.
