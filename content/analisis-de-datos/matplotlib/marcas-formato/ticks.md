---
titulo: set_xticks y set_yticks
orden: 20
busqueda:
  - set_xticks
  - set_yticks
  - etiquetas manuales
plantilla: curso
---

## Explicación

Fijan posiciones de marcas y, opcionalmente, sus etiquetas.

## Ejemplo [1] · Etiquetar trimestres

```python probar
fig, ax = plt.subplots()
ax.plot([1,2,3], [120,150,210])
ax.set_xticks([1,2,3], ['T1','T2','T3'])
ax.set_yticks([100,150,200])
```

Las posiciones siguen siendo numéricas.

### Resultado

Tres marcas x etiquetadas T1, T2 y T3.

## Para recordar

La cantidad de etiquetas debe coincidir con la de posiciones.
