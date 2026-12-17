---
titulo: stackplot
orden: 40
busqueda:
  - stackplot
  - áreas apiladas
plantilla: curso
---

## Explicación

`stackplot()` apila áreas para representar componentes que cambian a lo largo de x.

## Ejemplo [1] · Mostrar ventas mensuales por canal

```python probar
fig, ax = plt.subplots()
ax.stackplot(meses, ventas*.6, ventas*.4, labels=['Online', 'Tienda'])
ax.legend()
```

Los canales representan 60 % y 40 % de cada total.

### Resultado

Dos áreas cuya suma sigue la serie ventas.

## Para recordar

El borde superior representa el total de las series.
