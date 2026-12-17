---
titulo: Vector con matriz
orden: 30
busqueda:
  - Vector con matriz
  - ajustar ventas por trimestre.
plantilla: curso
---

## Explicación

Un vector de longitud igual a las columnas se combina con cada fila de la matriz.

## Ejemplo [1] · Ajustar ventas por trimestre

```python probar
print(ventas + np.array([10, 20, 30, 40]))
```

Se comparan formas desde el último eje.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[110 170 230 290]
 [160 220 280 390]
 [210 220 230 190]]
```

## Para recordar

Se comparan formas desde el último eje.
