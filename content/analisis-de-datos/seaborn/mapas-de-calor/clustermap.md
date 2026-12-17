---
titulo: clustermap
orden: 70
busqueda:
  - clustermap
  - Agrupar sucursales por medidas
plantilla: curso
---

## Explicación

Agrupa filas y columnas según similitud y las reordena mediante clustering jerárquico.

## Ejemplo [1] · Agrupar sucursales por medidas

```python probar
perfil = ventas.groupby("sucursal")[["ingresos", "inversion", "pedidos"]].mean()
sns.clustermap(perfil, z_score=1, method="average", metric="euclidean", cmap="vlag")
```

Se estandarizan columnas y se calcula el agrupamiento jerárquico.

### Resultado

Mapa de calor reordenado con dendrogramas.

## Para recordar

Las distancias dependen de la escala de las variables; no es un gráfico de correlación por sí mismo.

## Nota

Requiere SciPy y una matriz sin faltantes ni columnas de varianza cero.
