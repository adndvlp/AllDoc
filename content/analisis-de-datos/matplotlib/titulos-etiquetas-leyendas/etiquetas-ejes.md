---
titulo: set_xlabel y set_ylabel
orden: 30
busqueda:
  - xlabel
  - ylabel
  - unidades
plantilla: curso
---

## Explicación

Los nombres de los ejes describen la variable representada, idealmente con su unidad.

## Ejemplo [1] · Indicar unidades de una gráfica

```python probar
fig, ax = plt.subplots()
ax.scatter(publicidad, ventas)
ax.set_xlabel('Publicidad (miles de MXN)')
ax.set_ylabel('Ventas (miles de MXN)')
```

Los textos identifican las dos variables.

### Resultado

Un diagrama de dispersión con ambos ejes identificados.

## Para recordar

No confundas la etiqueta del eje con sus marcas individuales.
