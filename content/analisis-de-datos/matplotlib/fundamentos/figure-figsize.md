---
titulo: plt.figure y figsize
orden: 30
busqueda:
  - figure
  - tamaño de figura
  - figsize
plantilla: curso
---

## Explicación

`figure()` crea un lienzo; `figsize` especifica su anchura y altura en pulgadas.

## Ejemplo [1] · Crear un lienzo ancho

```python probar
fig = plt.figure(figsize=(8, 3))
ax = fig.add_subplot(111)
ax.plot(meses, ventas)
```

`(8, 3)` controla las dimensiones del lienzo.

### Resultado

Una gráfica en una figura de 8 × 3 pulgadas.

## Para recordar

El tamaño físico y el DPI determinan el tamaño en píxeles de una salida rasterizada.
