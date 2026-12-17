---
titulo: Índices emparejados e ix_
orden: 80
busqueda:
  - Índices emparejados e ix_
  - comparar selección emparejada y rectangular.
plantilla: curso
---

## Explicación

Dos arrays de índices seleccionan pares de posiciones; ix_ construye el producto cartesiano de índices.

## Ejemplo [1] · Comparar selección emparejada y rectangular

```python probar
print(ventas[[0, 2], [1, 3]])
print(ventas[np.ix_([0, 2], [1, 3])])
```

No confundas pares fila-columna con una submatriz de todas las combinaciones.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[150 150]
[[150 250]
 [200 150]]
```

## Para recordar

No confundas pares fila-columna con una submatriz de todas las combinaciones.
