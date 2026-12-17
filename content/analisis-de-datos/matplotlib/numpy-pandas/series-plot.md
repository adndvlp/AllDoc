---
titulo: Series.plot
orden: 40
busqueda:
  - Series.plot
  - pandas
  - index
plantilla: curso
---

## Explicación

`Series.plot()` usa el índice como coordenada o etiqueta y los valores como magnitud.

## Ejemplo [1] · Dibujar ventas regionales

```python probar
fig, ax = plt.subplots()
s = pd.Series(ventas_region,index=regiones)
s.plot(kind='bar',ax=ax)
```

El índice contiene los nombres de regiones.

### Resultado

Barras de 240, 180 y 120.

## Para recordar

Configura el índice cuando quieras que aparezcan nombres de categorías.
