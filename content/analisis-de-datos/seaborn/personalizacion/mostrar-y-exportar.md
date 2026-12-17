---
titulo: Mostrar y exportar
orden: 110
busqueda:
  - Mostrar y exportar
  - Exportar un gráfico de ventas
plantilla: curso
---

## Explicación

`plt.show()` muestra figuras; `savefig()` exporta imágenes o documentos vectoriales.

## Ejemplo [1] · Exportar un gráfico de ventas

```python probar
ax = sns.barplot(data=ventas, x="canal", y="ingresos", estimator="sum", errorbar=None, color="steelblue")
ax.figure.savefig("ventas.png", dpi=150, bbox_inches="tight")
ax.figure.savefig("ventas.svg", bbox_inches="tight")
plt.show()
```

PNG es ráster y SVG vectorial; también puedes usar PDF.

### Resultado

Archivos `ventas.png` y `ventas.svg` en el directorio actual.

## Para recordar

Guarda antes de mostrar o cerrar; `dpi` afecta principalmente a la salida ráster.
