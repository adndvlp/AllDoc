---
titulo: Dispersión
orden: 50
busqueda:
  - dispersión
  - comparar cantidad y precio unitario
  - pandas visualización
plantilla: curso
---

## Explicación

La dispersión compara dos variables numéricas mediante puntos.

## Ejemplo [1] · Comparar cantidad y precio unitario

```python
ax = detalle.plot.scatter(x='cantidad',y='precio_unitario')
len(ax.collections[0].get_offsets())
```

La asociación visual no establece causalidad.

### Resultado · Ver resultado en pandas 2.2.3

```text
9
```

## Para recordar

La asociación visual no establece causalidad.

## Nota

Requiere matplotlib.
