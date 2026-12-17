---
titulo: Rendimiento
orden: 10
busqueda:
  - rendimiento
  - qué es rendimiento
  - cómo usar rendimiento en pandas
plantilla: curso
---

## Explicación

Reduce trabajo y memoria mediante operaciones vectorizadas, tipos apropiados y lecturas selectivas.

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

Mide antes de optimizar; evita bucles fila a fila si existe una operación directa.
