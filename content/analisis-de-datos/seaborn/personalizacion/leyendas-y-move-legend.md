---
titulo: Leyendas y move_legend
orden: 80
busqueda:
  - Leyendas y move_legend
  - Mover leyenda al exterior
plantilla: curso
---

## Explicación

`legend` controla la presencia de la leyenda; `move_legend` vuelve a crearla en otra posición.

## Ejemplo [1] · Mover leyenda al exterior

```python probar
ax = sns.scatterplot(data=ventas, x="inversion", y="ingresos", hue="canal")
sns.move_legend(ax, "upper left", bbox_to_anchor=(1, 1))
plt.tight_layout()
```

Se desplaza la leyenda a la derecha.

### Resultado

Leyenda fuera de la zona de puntos.

## Para recordar

La leyenda no debe tapar los datos.
