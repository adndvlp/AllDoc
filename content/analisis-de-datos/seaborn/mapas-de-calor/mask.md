---
titulo: mask
orden: 50
busqueda:
  - mask
  - Mostrar solo media matriz
plantilla: curso
---

## Explicación

`mask` oculta las celdas donde su valor es verdadero.

## Ejemplo [1] · Mostrar solo media matriz

```python probar
corr = ventas[["ingresos", "inversion", "pedidos"]].corr()
sns.heatmap(corr, mask=np.triu(np.ones_like(corr, dtype=bool), k=1), annot=True, cmap="vlag", vmin=-1, vmax=1)
```

Se oculta el triángulo superior por encima de la diagonal.

### Resultado

Seis celdas visibles de las nueve originales.

## Para recordar

Es útil para quitar la mitad redundante de una matriz simétrica.
