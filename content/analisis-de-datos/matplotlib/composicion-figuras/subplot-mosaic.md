---
titulo: subplot_mosaic
orden: 50
busqueda:
  - subplot_mosaic
  - paneles con nombre
  - dashboard
plantilla: curso
---

## Explicación

`subplot_mosaic()` define una composición por nombres y devuelve un diccionario de `Axes`.

## Ejemplo [1] · Organizar un reporte por nombre

```python probar
fig, axd = plt.subplot_mosaic([['ventas','ventas'],['region','pedidos']],layout='constrained')
axd['ventas'].plot(meses,ventas)
axd['region'].bar(regiones,ventas_region)
axd['pedidos'].hist(importes)
```

Los nombres permiten acceder a los paneles sin índices numéricos.

### Resultado

Un panel ancho arriba y dos abajo.

## Para recordar

Repite un nombre en celdas contiguas para crear un panel más grande.
