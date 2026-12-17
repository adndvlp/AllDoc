---
titulo: violinplot
orden: 50
busqueda:
  - violin
  - densidad
  - distribución
plantilla: curso
---

## Explicación

`violinplot()` estima la forma de una distribución mediante densidad suavizada.

## Ejemplo [1] · Comparar dos canales

```python probar
fig, ax = plt.subplots()
ax.violinplot([importes[:4], importes[4:]], showmedians=True)
ax.set_xticks([1, 2], ['A', 'B'])
```

Cada violín representa una muestra de importes.

### Resultado

Dos siluetas con sus medianas marcadas.

## Para recordar

La anchura refleja densidad estimada; no el conteo exacto.
