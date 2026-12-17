---
titulo: Tamaño y color
orden: 20
busqueda:
  - bubble
  - burbujas
  - s
  - c
  - cmap
plantilla: curso
---

## Explicación

`s` controla el área de cada marcador en puntos cuadrados y `c` puede representar una variable numérica.

## Ejemplo [1] · Representar ventas, inversión y pedidos

```python probar
fig, ax = plt.subplots()
p = ax.scatter(publicidad, ventas, s=pedidos*5, c=pedidos, cmap='viridis')
fig.colorbar(p, ax=ax, label='Pedidos')
```

El tamaño y el color codifican el conteo de pedidos.

### Resultado

Seis puntos con tamaños variables y una escala de color.

## Para recordar

Distingue el color fijo (`color`) de los valores mapeados (`c`).
