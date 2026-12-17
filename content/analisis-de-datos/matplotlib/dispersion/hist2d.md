---
titulo: hist2d
orden: 30
busqueda:
  - histograma 2D
  - densidad bivariada
plantilla: curso
---

## Explicación

`hist2d()` cuenta observaciones en celdas rectangulares de dos dimensiones.

## Ejemplo [1] · Contar pares de inversión y ventas

```python probar
fig, ax = plt.subplots()
h = ax.hist2d(publicidad, ventas, bins=3)
fig.colorbar(h[3], ax=ax)
print(h[0].sum())
```

La matriz de frecuencias está en `h[0]`.

### Resultado

Una rejilla 3 × 3 y salida `6.0`.

## Para recordar

Cada celda contiene el conteo de pares x-y que caen dentro de sus bordes.
