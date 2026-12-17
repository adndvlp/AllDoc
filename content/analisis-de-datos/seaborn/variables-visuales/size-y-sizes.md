---
titulo: size y sizes
orden: 30
busqueda:
  - size y sizes
  - Representar volumen de pedidos
plantilla: curso
---

## Explicación

`size` asigna tamaño a una variable; `sizes` controla el intervalo de tamaños.

## Ejemplo [1] · Representar volumen de pedidos

```python probar
sns.scatterplot(data=ventas, x="inversion", y="ingresos", size="pedidos", sizes=(30, 180))
```

Los registros con más pedidos se dibujan con mayor área.

### Resultado

Puntos de tamaños variables y leyenda.

## Para recordar

El tamaño representa magnitud, no una categoría necesariamente.
