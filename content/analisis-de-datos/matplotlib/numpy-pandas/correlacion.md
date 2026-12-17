---
titulo: Correlación
orden: 70
busqueda:
  - corr
  - correlación
  - heatmap
  - pandas
plantilla: curso
---

## Explicación

Una matriz de correlación resume asociaciones lineales entre columnas numéricas y puede mostrarse como mapa de calor.

## Ejemplo [1] · Visualizar correlaciones

```python probar
fig, ax = plt.subplots()
corr = df[['ventas','meta','publicidad']].corr()
im = ax.imshow(corr,vmin=-1,vmax=1,cmap='coolwarm')
ax.set_xticks(range(3),corr.columns)
ax.set_yticks(range(3),corr.columns)
fig.colorbar(im,ax=ax)
```

La escala simétrica permite distinguir signos.

### Resultado

Matriz 3 × 3 simétrica con diagonal igual a 1.

## Para recordar

Los coeficientes de Pearson están entre -1 y 1; correlación no implica causalidad.
