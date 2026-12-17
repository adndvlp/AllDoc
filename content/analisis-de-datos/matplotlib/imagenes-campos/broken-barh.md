---
titulo: broken_barh
orden: 50
busqueda:
  - broken_barh
  - gantt
  - intervalos
  - cronograma
plantilla: curso
---

## Explicación

`broken_barh()` dibuja segmentos horizontales con posiciones de inicio y duración.

## Ejemplo [1] · Mostrar fases de un proyecto

```python probar
fig, ax = plt.subplots()
ax.broken_barh([(0,2),(3,2)],(10,5))
ax.broken_barh([(1,4)],(20,5))
ax.set_yticks([12.5,22.5],['A','B'])
ax.set_xlabel('Días')
```

Cada fila tiene sus propios intervalos.

### Resultado

A ocupa días 0–2 y 3–5; B ocupa 1–5.

## Para recordar

Los pares x son `(inicio, duración)`, no `(inicio, fin)`.
