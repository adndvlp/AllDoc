---
titulo: Histogramas
orden: 40
busqueda:
  - histogramas
  - visualizar distribución de montos
  - pandas visualización
plantilla: curso
---

## Explicación

Un histograma representa frecuencias por intervalos numéricos.

## Ejemplo [1] · Visualizar distribución de montos

```python
ax = pedidos['monto'].plot.hist(bins=[0,100,200,300],title='Montos')
[p.get_height() for p in ax.patches]
```

El número de intervalos cambia la resolución de la distribución.

### Resultado · Ver resultado en pandas 2.2.3

```text
[np.float64(1.0), np.float64(3.0), np.float64(3.0)]
```

## Para recordar

El número de intervalos cambia la resolución de la distribución.

## Nota

Requiere matplotlib.
