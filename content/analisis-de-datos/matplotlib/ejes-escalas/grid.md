---
titulo: grid
orden: 30
busqueda:
  - grid
  - cuadrícula
  - axis
  - major
  - minor
plantilla: curso
---

## Explicación

`grid()` muestra líneas de referencia alineadas con las marcas de los ejes.

## Ejemplo [1] · Añadir referencias horizontales

```python probar
fig, ax = plt.subplots()
ax.bar(regiones, ventas_region)
ax.set_axisbelow(True)
ax.grid(axis='y', alpha=.25)
```

Solo se muestran guías del eje y, detrás de las barras.

### Resultado

Líneas horizontales tenues.

## Para recordar

Una cuadrícula suave facilita leer magnitudes sin competir con los datos.
