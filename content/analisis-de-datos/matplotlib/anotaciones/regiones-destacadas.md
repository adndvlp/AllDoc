---
titulo: axhspan y axvspan
orden: 70
busqueda:
  - axhspan
  - axvspan
  - banda
  - periodo
plantilla: curso
---

## Explicación

`axhspan()` sombrea una franja y; `axvspan()` sombrea un intervalo x.

## Ejemplo [1] · Destacar periodo y rango objetivo

```python probar
fig, ax = plt.subplots()
ax.plot(meses,ventas)
ax.axhspan(150,180,alpha=.15)
ax.axvspan(2,3,alpha=.1)
```

La franja vertical abarca marzo a abril.

### Resultado

Una banda horizontal de 150 a 180 y una vertical entre ambos meses.

## Para recordar

Las franjas cubren por defecto toda la extensión perpendicular del panel.
