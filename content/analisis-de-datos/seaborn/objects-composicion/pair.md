---
titulo: pair
orden: 30
busqueda:
  - pair
  - Comparar predictores de ingresos
plantilla: curso
---

## Explicación

`pair()` crea combinaciones de variables en los ejes.

## Ejemplo [1] · Comparar predictores de ingresos

```python probar
so.Plot(ventas, y="ingresos").pair(x=["inversion", "pedidos"]).add(so.Dot()).show()
```

Se repite el gráfico para cada variable X.

### Resultado

Dos dispersiones con ingresos en Y.

## Para recordar

Especifica listas para controlar las combinaciones.
