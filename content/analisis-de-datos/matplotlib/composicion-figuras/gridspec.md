---
titulo: GridSpec
orden: 40
busqueda:
  - GridSpec
  - add_gridspec
  - rejilla
  - panel ancho
plantilla: curso
---

## Explicación

`GridSpec` define una cuadrícula en la que los paneles pueden ocupar varias celdas.

## Ejemplo [1] · Crear un panel principal ancho

```python probar
fig = plt.figure(layout='constrained')
gs = fig.add_gridspec(2,2)
a = fig.add_subplot(gs[0,:])
a.plot(meses,ventas)
fig.add_subplot(gs[1,0]).bar(regiones,ventas_region)
fig.add_subplot(gs[1,1]).hist(importes)
```

El primer panel ocupa ambas columnas de la fila superior.

### Resultado

Tres paneles: uno ancho arriba y dos pequeños abajo.

## Para recordar

Las selecciones de celdas usan índices de Python desde cero.
