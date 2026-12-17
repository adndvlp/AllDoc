---
titulo: color y alpha
orden: 20
busqueda:
  - color
  - alpha
  - transparencia
  - hex
plantilla: curso
---

## Explicación

`color` fija el color de un objeto y `alpha` su opacidad, de 0 a 1.

## Ejemplo [1] · Atenuar los puntos

```python probar
fig, ax = plt.subplots()
ax.scatter(publicidad, ventas, color='#167D9A', alpha=.4)
```

Los puntos tienen 40 % de opacidad.

### Resultado

Seis marcadores semitransparentes.

## Para recordar

Una opacidad menor facilita ver superposiciones.
