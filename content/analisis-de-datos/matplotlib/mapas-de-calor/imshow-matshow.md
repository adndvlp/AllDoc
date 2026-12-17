---
titulo: imshow y matshow
orden: 20
busqueda:
  - imshow
  - matshow
  - matriz
  - origin
  - interpolation
plantilla: curso
---

## Explicación

`imshow()` representa un array como imagen; `matshow()` ofrece valores predeterminados apropiados para matrices.

## Ejemplo [1] · Mostrar celdas sin suavizado

```python probar
fig, ax = plt.subplots()
ax.imshow(matriz, interpolation='nearest', origin='upper')
```

La primera fila aparece arriba.

### Resultado

Nueve celdas de color, sin interpolación visual.

## Ejemplo [2] · Mostrar una matriz rápidamente

```python probar
fig, ax = plt.subplots()
ax.matshow(matriz)
```

`matshow()` configura la visualización matricial.

### Resultado

La matriz con coordenadas de fila y columna.

## Para recordar

En `imshow`, la primera dimensión son filas y la segunda columnas.
