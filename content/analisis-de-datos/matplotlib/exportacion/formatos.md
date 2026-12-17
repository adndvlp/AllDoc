---
titulo: PNG, JPG, SVG y PDF
orden: 40
busqueda:
  - png
  - jpg
  - svg
  - pdf
  - vector
  - raster
plantilla: curso
---

## Explicación

PNG y JPG son rasterizados; SVG y PDF pueden conservar líneas y texto como elementos vectoriales.

## Ejemplo [1] · Exportar en varios formatos

```python probar
fig, ax = plt.subplots()
ax.plot(meses,ventas)
for ext in ['png','jpg','svg','pdf']:
    fig.savefig(salida/f'ventas.{ext}')
```

La extensión selecciona el formato en los backends compatibles.

### Resultado

Cuatro archivos con la misma gráfica en formatos diferentes.

## Para recordar

JPG no admite transparencia; SVG y PDF pueden incluir elementos rasterizados.
