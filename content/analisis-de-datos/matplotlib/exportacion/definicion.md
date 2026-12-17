---
titulo: Exportación
orden: 10
busqueda:
  - savefig
  - exportar gráfica
  - guardar
plantilla: curso
---

## Explicación

`savefig()` exporta una figura a un archivo. El formato suele inferirse de la extensión.

## Ejemplo [1] · Guardar una gráfica de ventas

```python probar
fig, ax = plt.subplots()
ax.plot(meses,ventas)
fig.savefig(salida/'ventas.png',dpi=150)
```

La ruta pertenece al directorio de ejemplos.

### Resultado

Archivo PNG con la línea de ventas.

## Para recordar

Guarda la figura concreta con `fig.savefig()`.
