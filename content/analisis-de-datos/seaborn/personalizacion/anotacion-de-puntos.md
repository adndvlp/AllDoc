---
titulo: Anotación de puntos
orden: 120
busqueda:
  - Anotación de puntos
  - Señalar el mayor ingreso
plantilla: curso
---

## Explicación

`ax.annotate()` sitúa texto asociado a una coordenada, con un desplazamiento opcional.

## Ejemplo [1] · Señalar el mayor ingreso

```python probar
ax = sns.scatterplot(data=ventas, x="inversion", y="ingresos")
fila = ventas.loc[ventas["ingresos"].idxmax()]
ax.annotate("Mayor ingreso", xy=(fila["inversion"], fila["ingresos"]), xytext=(-80, -20), textcoords="offset points", arrowprops={"arrowstyle":"->"})
```

La flecha señala el punto de mayor ingreso.

### Resultado

Etiqueta asociada al ingreso de 180.

## Para recordar

Usa coordenadas de datos para señalar una observación concreta.
