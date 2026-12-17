---
titulo: Histograma con KDE
orden: 40
busqueda:
  - Histograma con KDE
  - Comparar barras y curva
plantilla: curso
---

## Explicación

`kde=True` añade una curva suavizada de distribución.

## Ejemplo [1] · Comparar barras y curva

```python probar
sns.histplot(data=ventas, x="ingresos", kde=True, color="steelblue")
```

Combina frecuencias y densidad suavizada a escala del histograma.

### Resultado

Barras con una curva superpuesta.

## Para recordar

La curva es una estimación y no un recuento exacto.
