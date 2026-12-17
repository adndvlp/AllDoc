---
titulo: linewidths, square y colorbar
orden: 60
busqueda:
  - linewidths, square y colorbar
  - Ajustar la leyenda de colores
plantilla: curso
---

## Explicación

`linewidths` separa celdas, `square` iguala su forma y `cbar` controla la barra de color.

## Ejemplo [1] · Ajustar la leyenda de colores

```python probar
sns.heatmap(matriz, square=True, linewidths=.5, cbar=True, cbar_kws={"label":"Ingresos"})
```

La barra de color recibe una etiqueta explícita.

### Resultado

Cuatro celdas cuadradas con barra de color titulada Ingresos.

## Para recordar

La barra de color permite interpretar la magnitud de las celdas.
