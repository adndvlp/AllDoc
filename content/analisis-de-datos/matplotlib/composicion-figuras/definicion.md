---
titulo: Composición de figuras
orden: 10
busqueda:
  - subplots
  - dashboard
  - paneles
plantilla: curso
---

## Explicación

Una figura puede contener varios paneles para mostrar indicadores relacionados de forma coordinada.

## Ejemplo [1] · Combinar ventas y distribución

```python probar
fig, axs = plt.subplots(1,2,figsize=(8,3),layout='constrained')
axs[0].plot(meses,ventas)
axs[1].hist(importes)
```

`axs[0]` y `axs[1]` son dos regiones distintas.

### Resultado

Una línea y un histograma lado a lado.

## Para recordar

Cada panel tiene su propio `Axes`; configura títulos y escalas según su función.
