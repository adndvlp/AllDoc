---
titulo: Normalize y LogNorm
orden: 20
busqueda:
  - Normalize
  - LogNorm
  - colores logarítmicos
plantilla: curso
---

## Explicación

`Normalize` transforma linealmente un rango de datos; `LogNorm` lo hace logarítmicamente y requiere valores positivos.

## Ejemplo [1] · Comparar dos magnitudes con escala lineal

```python probar
fig, ax = plt.subplots()
norm = colors.Normalize(vmin=0, vmax=100)
im = ax.imshow(matriz, norm=norm, cmap='viridis')
fig.colorbar(im, ax=ax)
print(norm(50))
```

50 ocupa el centro de la escala de color.

### Resultado

Salida `0.5` y una barra de color.

## Ejemplo [2] · Distinguir órdenes de magnitud

```python probar
fig, ax = plt.subplots()
im = ax.imshow([[1,10],[100,1000]], norm=colors.LogNorm(vmin=1,vmax=1000))
fig.colorbar(im, ax=ax)
```

Los factores de 10 ocupan intervalos iguales de color.

### Resultado

Cuatro celdas con escala logarítmica de color.

## Para recordar

No confundas una escala de color logarítmica con un eje logarítmico.
