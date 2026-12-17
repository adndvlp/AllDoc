---
titulo: Paletas secuenciales y divergentes
orden: 40
busqueda:
  - Paletas secuenciales y divergentes
  - Mostrar desviación respecto a una meta
plantilla: curso
---

## Explicación

Una secuencial representa magnitud creciente; una divergente representa dos direcciones respecto a un centro.

## Ejemplo [1] · Mostrar desviación respecto a una meta

```python probar
sns.heatmap(matriz - 500, cmap="vlag", center=0, annot=True, fmt=".0f")
```

Cero significa haber alcanzado el objetivo de 500.

### Resultado

Celdas con diferencias de -60, 20 y 100 según combinación.

## Para recordar

Elige centro significativo solo cuando tenga interpretación.
