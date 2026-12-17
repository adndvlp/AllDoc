---
titulo: Límites y escalas
orden: 40
busqueda:
  - Límites y escalas
  - Mostrar ingresos en escala logarítmica
plantilla: curso
---

## Explicación

`set_xlim` y `set_ylim` cambian el rango visible; `set_xscale` y `set_yscale` cambian la escala.

## Ejemplo [1] · Mostrar ingresos en escala logarítmica

```python probar
ax = sns.scatterplot(data=ventas, x="inversion", y="ingresos")
ax.set_yscale("log")
```

El eje Y representa razones multiplicativas.

### Resultado

Dispersión con eje Y logarítmico.

## Para recordar

No recortes el origen de barras si eso exagera diferencias; la escala log requiere valores positivos.
