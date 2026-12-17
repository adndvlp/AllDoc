---
titulo: set_xticklabels y set_yticklabels
orden: 30
busqueda:
  - set_xticklabels
  - set_yticklabels
  - etiquetas
plantilla: curso
---

## Explicación

Modifican los textos de marcas existentes. Es preferible fijar posiciones y textos juntos con `set_xticks` o `set_yticks`.

## Ejemplo [1] · Renombrar marcas fijas

```python probar
fig, ax = plt.subplots()
ax.plot([1,2,3], [10,20,30])
ax.set_xticks([1,2,3])
ax.set_xticklabels(['Ene','Feb','Mar'])
ax.set_yticks([10,20,30])
ax.set_yticklabels(['10 u','20 u','30 u'])
```

Las etiquetas corresponden a posiciones fijas.

### Resultado

Meses en x y unidades en y.

## Para recordar

Fija primero las posiciones para que las etiquetas no queden desalineadas al cambiar la escala.
