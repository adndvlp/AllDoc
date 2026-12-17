---
titulo: linestyle y linewidth
orden: 30
busqueda:
  - linestyle
  - linewidth
  - --
  - ":"
  - grosor
plantilla: curso
---

## Explicación

`linestyle` define el patrón de una línea; `linewidth` su grosor en puntos.

## Ejemplo [1] · Separar una serie de su objetivo

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas, linestyle='-', linewidth=2)
ax.plot(meses, metas, linestyle=':', linewidth=1)
```

La línea continua es más gruesa que la punteada.

### Resultado

Dos líneas visualmente diferenciadas.

## Para recordar

Combina patrones con color para distinguir series.
