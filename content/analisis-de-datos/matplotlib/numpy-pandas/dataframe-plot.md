---
titulo: DataFrame.plot
orden: 30
busqueda:
  - DataFrame.plot
  - kind
  - x
  - y
  - ax
plantilla: curso
---

## Explicación

`DataFrame.plot()` permite elegir columnas y el tipo de visualización con el backend Matplotlib.

## Ejemplo [1] · Dibujar ventas y metas desde columnas

```python probar
fig, ax = plt.subplots()
df.plot(x='mes',y=['ventas','meta'],ax=ax,kind='line')
```

Pandas envía las dos columnas al mismo panel.

### Resultado

Dos líneas y una leyenda con los nombres de las columnas.

## Para recordar

Pasa `ax` para controlar la ubicación de la gráfica.
