---
titulo: dpi
orden: 20
busqueda:
  - dpi
  - resolución
  - píxeles
  - calidad
plantilla: curso
---

## Explicación

`dpi` indica puntos por pulgada para la salida rasterizada y afecta su resolución.

## Ejemplo [1] · Exportar una figura de 4 por 3 pulgadas

```python probar
fig, ax = plt.subplots(figsize=(4,3))
ax.plot(meses,ventas)
fig.savefig(salida/'ventas-300.png',dpi=300)
```

Sin recorte adicional, multiplica las pulgadas por el DPI.

### Resultado

PNG de 1200 × 900 píxeles con la configuración compartida.

## Para recordar

A mayor DPI, más píxeles para un tamaño físico fijo.
